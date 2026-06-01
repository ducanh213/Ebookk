import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Button, Badge, message } from 'antd';
import { ShoppingCartOutlined, FireFilled } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Meta } = Card;

const Home = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:5000/books');
                setBooks(response.data);
            } catch (error) {
                console.error("Error fetching books:", error);
                message.error("Không thể tải danh sách sách!");
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, []);

    const handleAddToCart = (book) => {
        // Simple local storage cart for MVP
        const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = currentCart.find(item => item.id === book.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            currentCart.push({ ...book, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(currentCart));
        message.success(`Đã thêm "${book.title}" vào giỏ hàng!`);
    };

    // Tự động lấy danh sách các thể loại có thực từ CSDL (lấy 4 thể loại đầu tiên)
    const categories = Array.from(new Set(books.map(b => b.category))).slice(0, 4);

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 pb-10">
            {/* Flash Sale Banner */}
            <div className="bg-gradient-to-r from-blue-500 to-teal-400 text-white py-12 px-6 text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-10"></div>
                <div className="relative z-10">
                    <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-2">
                        <FireFilled className="text-yellow-400" /> SIÊU SALE SÁCH HAY
                    </h1>
                    <p className="text-lg">Giảm giá cực mạnh lên đến 50% cho tất cả các đầu sách nổi bật!</p>
                    <Button 
                        size="large" 
                        type="primary" 
                        className="mt-6 bg-white text-blue-600 border-none font-bold hover:bg-gray-100"
                        onClick={() => navigate('/cart')}
                    >
                        Đến Giỏ Hàng <ShoppingCartOutlined />
                    </Button>
                </div>
            </div>

            {/* Books by Category */}
            <div className="container mx-auto px-4 mt-12">
                {categories.map(category => {
                    const categoryBooks = books.filter(b => b.category === category);
                    if (categoryBooks.length === 0) return null;

                    return (
                        <div key={category} className="mb-12">
                            <h2 className="text-2xl font-bold mb-6 border-b border-gray-700 pb-2 text-burntOrange">
                                Thể loại: {category}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {categoryBooks.map(book => (
                                    <Badge.Ribbon text="Sale" color="#cc5500" key={book.id}>
                                        <Card
                                            hoverable
                                            className="bg-white border-gray-200 shadow-sm overflow-hidden group transition-transform duration-300 transform hover:scale-105"
                                            cover={
                                                <div className="h-64 overflow-hidden bg-gray-100 flex items-center justify-center">
                                                    <img 
                                                        alt={book.title} 
                                                        src={book.image_url} 
                                                        className="h-full object-cover w-full group-hover:opacity-80 transition-opacity"
                                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150x200?text=No+Image'; }}
                                                    />
                                                </div>
                                            }
                                            actions={[
                                                <Button 
                                                    type="primary" 
                                                    icon={<ShoppingCartOutlined />} 
                                                    className="bg-burntOrange hover:bg-orange-600 border-none w-[90%]"
                                                    onClick={() => handleAddToCart(book)}
                                                >
                                                    Thêm vào giỏ
                                                </Button>
                                            ]}
                                        >
                                            <Meta 
                                                title={<span className="text-gray-800 font-semibold text-lg">{book.title}</span>} 
                                                description={
                                                    <div className="text-gray-500">
                                                        <p className="truncate">{book.author}</p>
                                                        <p className="text-burntOrange font-bold text-lg mt-2">
                                                            {book.price.toLocaleString('vi-VN')} đ
                                                        </p>
                                                    </div>
                                                } 
                                            />
                                        </Card>
                                    </Badge.Ribbon>
                                ))}
                            </div>
                        </div>
                    );
                })}
                {loading && <p className="text-center text-gray-500">Đang tải dữ liệu...</p>}
            </div>
        </div>
    );
};

export default Home;
