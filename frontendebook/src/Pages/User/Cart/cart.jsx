import React, { useState, useEffect } from 'react';
import { Button, Input, Table, message, Radio } from 'antd';
import { DeleteOutlined, CreditCardOutlined, HomeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { createOrder, createOrderItem } from '../../../Api/apiManageOrder';
import { fetchListCartItemByUser, updateCartItem, deleteCartItem } from '../../../Api/apiManageCart';
import { fetchListBook } from '../../../Api/apiManageBook';
import { useDispatch, useSelector } from "react-redux";
import { updateData } from "../../../Redux/dataSlice";

export const CartPage = () => {
    const [cartItems, setCartItems] = useState([]);
    const [email, setEmail] = useState('');
    const [recipientName, setRecipientName] = useState('');
    const [recipientPhone, setRecipientPhone] = useState('');
    const [shippingAddress, setShippingAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const checkDataChange = useSelector((state) => state.data.value);

    const loadData = async (currentUser) => {
        try {
            const listCartItem = await fetchListCartItemByUser(currentUser.user_id);
            const listBook = await fetchListBook();
            
            const items = listCartItem.map(item => {
                const bookInfo = listBook.find(b => b.id === item.book_id);
                return {
                    id: item.book_id,
                    cart_id: item.cart_id,
                    title: bookInfo ? bookInfo.title : "Sách không xác định",
                    image_url: bookInfo ? bookInfo.image_url : "",
                    price: bookInfo ? bookInfo.price : 0,
                    quantity: item.quantity,
                    stock_quantity: bookInfo ? bookInfo.stock_quantity : 0
                };
            });
            setCartItems(items);
        } catch (error) {
            console.error("Lỗi tải giỏ hàng", error);
        }
    };

    useEffect(() => {
        const userString = localStorage.getItem("user");
        if (userString) {
            const currentUser = JSON.parse(userString);
            setUser(currentUser);
            setRecipientName(currentUser.user_name || "");
            setRecipientPhone(currentUser.user_phone || "");
            setShippingAddress(currentUser.user_address || "");
            setEmail(currentUser.user_email || "");
            loadData(currentUser);
        }
    }, [checkDataChange]);

    const handleRemove = async (book_id, cart_id) => {
        try {
            await deleteCartItem(cart_id, book_id);
            message.info('Đã xóa sách khỏi giỏ hàng.');
            dispatch(updateData(!checkDataChange));
        } catch (error) {
            message.error('Lỗi khi xóa sản phẩm khỏi giỏ hàng.');
        }
    };

    const handleQuantityChange = async (record, newQuantity) => {
        if (newQuantity < 1) return;
        if (newQuantity > record.stock_quantity) {
            message.warning(`Số lượng sách trong kho chỉ còn ${record.stock_quantity}`);
            return;
        }
        try {
            await updateCartItem(record.cart_id, record.id, {
                quantity: newQuantity,
                price_at_purchase: newQuantity * record.price
            });
            dispatch(updateData(!checkDataChange));
        } catch (error) {
            message.error('Lỗi cập nhật số lượng.');
        }
    };

    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        if (cartItems.length === 0) {
            message.warning("Giỏ hàng của bạn đang trống!");
            return;
        }
        if (!email || !recipientName || !recipientPhone || !shippingAddress) {
            message.warning("Vui lòng nhập đầy đủ thông tin giao hàng!");
            return;
        }
        if (!user) {
            message.warning("Vui lòng đăng nhập trước khi thanh toán!");
            navigate('/login');
            return;
        }

        setIsCheckoutLoading(true);
        try {
            const date = new Date();
            const yy = String(date.getFullYear()).slice(-2);
            const mm = String(date.getMonth() + 1).padStart(2, '0');
            const dd = String(date.getDate()).padStart(2, '0');
            const transId = `${yy}${mm}${dd}_${Math.floor(Math.random() * 100000)}`;

            const methodText = paymentMethod === 'COD' ? "Thanh toán khi nhận hàng" : "Thanh toán qua ZaloPay";

            const orderData = {
                user_id: user.user_id,
                recipient_name: recipientName,
                recipient_phone: recipientPhone,
                recipient_email: email,
                shipping_address: shippingAddress,
                payment_method: methodText,
                total_price: totalAmount,
                status: "Chờ xác nhận",
                payment_id_zalopay: paymentMethod === 'Online' ? transId : "COD_" + Date.now(),
                payment_status: "Chưa thanh toán"
            };

            const createdOrder = await createOrder(orderData);
            
            if (createdOrder && createdOrder.order_id) {
                for (const item of cartItems) {
                    const orderItemData = {
                        order_id: createdOrder.order_id,
                        book_id: item.id,
                        price_per_item: item.price,
                        quantity: item.quantity,
                        total_price: item.price * item.quantity
                    };
                    await createOrderItem(orderItemData);
                    await deleteCartItem(item.cart_id, item.id);
                }
                dispatch(updateData(!checkDataChange));
            }

            if (paymentMethod === 'Online') {
                message.success("Tạo đơn hàng thành công, đang chuyển đến cổng thanh toán...");
                navigate(`/thanh-toan?orderId=${createdOrder.order_id}&amount=${totalAmount}`);
                return;
            } else {
                const orderList = cartItems.map(item => `- ${item.title} (x${item.quantity}): ${(item.price * item.quantity).toLocaleString('vi-VN')} đ`).join('\n');
                const mailMessage = `Cảm ơn bạn đã đặt hàng tại EBook!\n\nMã đơn hàng: #${createdOrder ? createdOrder.order_id : 'N/A'}\nChi tiết đơn hàng:\n${orderList}\n\nPhương thức: Thanh toán khi nhận hàng\nTổng cộng: ${totalAmount.toLocaleString('vi-VN')} đ\n\nChúng tôi sẽ sớm liên hệ và giao hàng cho bạn!`;

                axios.post('http://127.0.0.1:5000/send-email', {
                    recipient: email,
                    subject: "Xác nhận đơn hàng từ EBook",
                    message: mailMessage
                }).catch(console.error);

                message.success("Đặt hàng thành công! Vui lòng chờ xác nhận.");
                setEmail('');
            }
        } catch (error) {
            console.error(error);
            message.error("Lỗi hệ thống khi xử lý thanh toán.");
        } finally {
            setIsCheckoutLoading(false);
        }
    };

    const columns = [
        {
            title: 'Sản phẩm',
            dataIndex: 'title',
            key: 'title',
            render: (text, record) => (
                <div className="flex items-center gap-4">
                    <img src={record.image_url} alt={text} className="w-12 h-16 object-cover rounded" />
                    <span className="text-textMain font-medium">{text}</span>
                </div>
            )
        },
        {
            title: 'Đơn giá',
            dataIndex: 'price',
            key: 'price',
            render: (price) => <span className="text-textMuted">{price.toLocaleString('vi-VN')} đ</span>
        },
        {
            title: 'Số lượng',
            key: 'quantity',
            render: (_, record) => (
                <div className="flex items-center gap-2">
                    <Button size="small" onClick={() => handleQuantityChange(record, record.quantity - 1)}>-</Button>
                    <span className="text-textMain w-6 text-center">{record.quantity}</span>
                    <Button size="small" onClick={() => handleQuantityChange(record, record.quantity + 1)}>+</Button>
                </div>
            )
        },
        {
            title: 'Thành tiền',
            key: 'total',
            render: (_, record) => <span className="text-burntOrange font-bold">{(record.price * record.quantity).toLocaleString('vi-VN')} đ</span>
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_, record) => (
                <Button danger type="text" icon={<DeleteOutlined />} onClick={() => handleRemove(record.id, record.cart_id)} />
            )
        }
    ];

    return (
        <div className="bg-darkBg min-h-screen text-textMain py-10 px-4">
            <div className="container mx-auto max-w-5xl">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-burntOrange">Giỏ hàng của bạn</h1>
                    <Button icon={<HomeOutlined />} onClick={() => navigate('/')} className="bg-darkCard text-textMain border-gray-600 hover:text-burntOrange hover:border-burntOrange">
                        Tiếp tục mua sắm
                    </Button>
                </div>

                <div className="bg-darkCard p-6 rounded-lg shadow-lg border border-gray-700">
                    <Table 
                        dataSource={cartItems} 
                        columns={columns} 
                        rowKey="id" 
                        pagination={false}
                    />
                    
                    <div className="mt-8 flex flex-col md:flex-row justify-between items-start border-t border-gray-700 pt-6">
                        <div className="w-full md:w-1/2 mb-6 md:mb-0 space-y-4">
                            <h3 className="text-xl font-bold text-burntOrange mb-4">Thông tin giao hàng</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-textMuted mb-2">Họ và tên:</label>
                                    <Input 
                                        placeholder="Nhập họ tên..." 
                                        value={recipientName}
                                        onChange={(e) => setRecipientName(e.target.value)}
                                        className="bg-darkBg text-textMain border-gray-600 focus:border-burntOrange h-10"
                                    />
                                </div>
                                <div>
                                    <label className="block text-textMuted mb-2">Số điện thoại:</label>
                                    <Input 
                                        placeholder="Nhập số điện thoại..." 
                                        value={recipientPhone}
                                        onChange={(e) => setRecipientPhone(e.target.value)}
                                        className="bg-darkBg text-textMain border-gray-600 focus:border-burntOrange h-10"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-textMuted mb-2">Email nhận hóa đơn:</label>
                                <Input 
                                    type="email" 
                                    placeholder="Nhập email của bạn..." 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-darkBg text-textMain border-gray-600 focus:border-burntOrange h-10"
                                />
                            </div>
                            <div>
                                <label className="block text-textMuted mb-2">Địa chỉ giao hàng:</label>
                                <Input.TextArea 
                                    placeholder="Nhập địa chỉ giao hàng cụ thể..." 
                                    value={shippingAddress}
                                    onChange={(e) => setShippingAddress(e.target.value)}
                                    className="bg-darkBg text-textMain border-gray-600 focus:border-burntOrange"
                                    rows={3}
                                />
                            </div>
                            <div className="pt-2 border-t border-gray-700">
                                <label className="block text-textMuted mb-2">Phương thức thanh toán:</label>
                                <Radio.Group onChange={(e) => setPaymentMethod(e.target.value)} value={paymentMethod} className="flex flex-col space-y-2 mt-1">
                                    <Radio value="COD" className="text-lg font-medium" style={{ color: '#333' }}>Thanh toán khi nhận hàng (COD)</Radio>
                                    <Radio value="Online" className="text-lg font-medium" style={{ color: '#333' }}>Thanh toán Trực tuyến (Thẻ ATM/Visa)</Radio>
                                </Radio.Group>
                            </div>
                        </div>
                        
                        <div className="text-right w-full md:w-1/3 mt-4 md:mt-0">
                            <p className="text-xl text-textMuted mb-2">Tổng thanh toán:</p>
                            <p className="text-3xl font-bold text-burntOrange mb-4">{totalAmount.toLocaleString('vi-VN')} đ</p>
                            <Button 
                                type="primary" 
                                size="large" 
                                className="w-full bg-burntOrange hover:bg-orange-600 border-none h-12 text-lg"
                                icon={<CreditCardOutlined />}
                                onClick={handleCheckout}
                                loading={isCheckoutLoading}
                            >
                                {paymentMethod === 'Online' ? 'Thanh toán Trực tuyến' : 'Đặt hàng ngay'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
