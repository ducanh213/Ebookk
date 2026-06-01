import React, { useState, useEffect } from 'react';
import { Button, Input, Table, message, Modal } from 'antd';
import { DeleteOutlined, CreditCardOutlined, HomeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [email, setEmail] = useState('');
    const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(items);
    }, []);

    const handleRemove = (id) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        message.info('Đã xóa sách khỏi giỏ hàng.');
    };

    const handleQuantityChange = (id, newQuantity) => {
        if (newQuantity < 1) return;
        const updatedCart = cartItems.map(item => 
            item.id === id ? { ...item, quantity: newQuantity } : item
        );
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        if (cartItems.length === 0) {
            message.warning("Giỏ hàng của bạn đang trống!");
            return;
        }
        if (!email) {
            message.warning("Vui lòng nhập email để nhận hóa đơn!");
            return;
        }

        setIsCheckoutLoading(true);
        try {
            // Chuẩn bị nội dung email
            const orderList = cartItems.map(item => `- ${item.title} (x${item.quantity}): ${(item.price * item.quantity).toLocaleString('vi-VN')} đ`).join('\n');
            const mailMessage = `Cảm ơn bạn đã đặt hàng tại SÁCH HAY!\n\nChi tiết đơn hàng:\n${orderList}\n\nTổng cộng: ${totalAmount.toLocaleString('vi-VN')} đ\n\nChúc bạn có những giờ phút đọc sách vui vẻ!`;

            const response = await axios.post('http://127.0.0.1:5000/send-email', {
                recipient: email,
                subject: "Xác nhận đơn hàng từ SÁCH HAY",
                message: mailMessage
            });

            if (response.data.success) {
                message.success("Đặt hàng thành công! Đã gửi email xác nhận.");
                setCartItems([]);
                localStorage.removeItem('cart');
                setEmail('');
            } else {
                message.error("Có lỗi xảy ra khi gửi email xác nhận.");
            }
        } catch (error) {
            console.error(error);
            message.error("Lỗi kết nối đến server.");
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
                    <Button size="small" onClick={() => handleQuantityChange(record.id, record.quantity - 1)}>-</Button>
                    <span className="text-textMain w-6 text-center">{record.quantity}</span>
                    <Button size="small" onClick={() => handleQuantityChange(record.id, record.quantity + 1)}>+</Button>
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
                <Button danger type="text" icon={<DeleteOutlined />} onClick={() => handleRemove(record.id)} />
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
                        className="custom-dark-table"
                    />
                    
                    <div className="mt-8 flex flex-col md:flex-row justify-between items-end border-t border-gray-700 pt-6">
                        <div className="w-full md:w-1/2 mb-6 md:mb-0">
                            <label className="block text-textMuted mb-2">Email nhận hóa đơn:</label>
                            <Input 
                                type="email" 
                                placeholder="Nhập email của bạn..." 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-darkBg text-textMain border-gray-600 focus:border-burntOrange h-10"
                            />
                        </div>
                        
                        <div className="text-right w-full md:w-1/3">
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
                                Đặt hàng ngay
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            
            <style jsx>{`
                .custom-dark-table .ant-table {
                    background-color: transparent !important;
                    color: #f0f0f0;
                }
                .custom-dark-table .ant-table-thead > tr > th {
                    background-color: #1a1a1a !important;
                    color: #a0a0a0;
                    border-bottom: 1px solid #374151;
                }
                .custom-dark-table .ant-table-tbody > tr > td {
                    border-bottom: 1px solid #374151;
                }
                .custom-dark-table .ant-table-tbody > tr:hover > td {
                    background-color: #333333 !important;
                }
                .ant-empty-description {
                    color: #a0a0a0 !important;
                }
            `}</style>
        </div>
    );
};

export default Cart;
