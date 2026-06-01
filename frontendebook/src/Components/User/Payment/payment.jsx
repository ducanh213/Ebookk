import React, { useState } from 'react';
import { Button, Input, Form, message, Card, Spin } from 'antd';
import { CreditCardOutlined, SafetyCertificateOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Payment() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const orderId = searchParams.get('orderId');
    const amount = searchParams.get('amount');
    
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handlePayment = async () => {
        setIsLoading(true);
        try {
            // Giả lập xử lý thanh toán 1.5 giây
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Cập nhật trạng thái đơn hàng trên backend
            if (orderId) {
                await axios.put(`http://localhost:5000/orders/${orderId}`, {
                    payment_status: 'Đã thanh toán',
                    status: 'Đã xác nhận'
                });
            }
            
            setIsSuccess(true);
            message.success('Giao dịch thành công!');
            
            // Chuyển về trang chủ sau 2 giây
            setTimeout(() => {
                navigate('/');
            }, 2000);
            
        } catch (error) {
            console.error('Payment error:', error);
            message.error('Có lỗi xảy ra, vui lòng thử lại!');
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-darkBg text-textMain">
                <Card className="w-full max-w-md bg-darkCard border-green-600 shadow-xl text-center p-8">
                    <CheckCircleOutlined className="text-6xl text-green-500 mb-4" />
                    <h2 className="text-2xl font-bold text-green-500 mb-2">Thanh Toán Thành Công!</h2>
                    <p className="text-textMuted mb-6">Mã đơn hàng: #{orderId}</p>
                    <p className="text-sm text-textMuted">Hệ thống sẽ tự động chuyển về trang chủ...</p>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-darkBg text-textMain py-10 px-4">
            <Card className="w-full max-w-md bg-darkCard border-gray-700 shadow-2xl">
                <div className="text-center mb-8">
                    <SafetyCertificateOutlined className="text-5xl text-blue-400 mb-2" />
                    <h2 className="text-2xl font-bold text-white">Cổng Thanh Toán Trực Tuyến</h2>
                    <p className="text-textMuted">Nhanh chóng & An toàn</p>
                </div>

                <div className="bg-gray-800 p-4 rounded-lg mb-6 border border-gray-600">
                    <div className="flex justify-between mb-2">
                        <span className="text-gray-400">Mã đơn hàng:</span>
                        <span className="font-bold text-white">#{orderId || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-400">Số tiền cần thanh toán:</span>
                        <span className="font-bold text-burntOrange text-lg">
                            {amount ? Number(amount).toLocaleString('vi-VN') : '0'} đ
                        </span>
                    </div>
                </div>

                <Form layout="vertical" onFinish={handlePayment}>
                    <Form.Item label={<span className="text-gray-300">Tên in trên thẻ</span>}>
                        <Input 
                            prefix={<CreditCardOutlined className="text-gray-500" />} 
                            defaultValue="SV THUYET TRINH" 
                            className="bg-gray-800 text-white border-gray-600 h-12 text-lg"
                            readOnly
                        />
                    </Form.Item>
                    
                    <Form.Item label={<span className="text-gray-300">Số thẻ tín dụng / Ghi nợ</span>}>
                        <Input 
                            defaultValue="9704 1234 5678 9999" 
                            className="bg-gray-800 text-white border-gray-600 h-12 text-lg font-mono tracking-widest"
                            readOnly
                        />
                    </Form.Item>

                    <div className="flex gap-4">
                        <Form.Item className="flex-1" label={<span className="text-gray-300">Ngày hết hạn</span>}>
                            <Input defaultValue="12/28" className="bg-gray-800 text-white border-gray-600 h-12 text-center" readOnly />
                        </Form.Item>
                        <Form.Item className="flex-1" label={<span className="text-gray-300">Mã CVV</span>}>
                            <Input type="password" defaultValue="123" className="bg-gray-800 text-white border-gray-600 h-12 text-center" readOnly />
                        </Form.Item>
                    </div>

                    <Button 
                        type="primary" 
                        htmlType="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-500 h-14 text-lg font-bold border-none mt-4"
                        loading={isLoading}
                    >
                        {isLoading ? 'Đang xử lý giao dịch...' : 'Xác Nhận Thanh Toán'}
                    </Button>
                </Form>
            </Card>
        </div>
    );
}

export default Payment;
