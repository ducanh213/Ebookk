import React, { useEffect, useState } from 'react';
import './admin.scss';
import { IoMdCart } from 'react-icons/io';
import { fetcListOrder } from '../../../Api/apiManageOrder';
import { getDashboard, getOrderRecent} from '../../../Api/apiHomeAdmin';
import { fetchListUser } from '../../../Api/apiManageUser';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export const AdminHome = () => {
	const [dashboard, setDashboard] = useState(null);
    const [listUserRecent,setlistUserRecent] = useState([]);
    const [listOrderRecent,setlistOrderRecent] = useState([]);
	const [listOrder, setListOrder] = useState([]);
	const [listOrderFinish, setListOrderFinish] = useState([]);
	  // Load dữ liệu sách và đơn hàng
	  useEffect(() => {
		const loadData = async () => {
		  const dataOrder = await fetcListOrder();
		  setListOrder(dataOrder);
		};
		loadData();
	  }, []);
	  // Lọc đơn hàng "Hoàn thành"
	  useEffect(() => {
		setListOrderFinish(
		  listOrder.filter((order) => order.status === "Hoàn thành" || order.payment_status === "Đã thanh toán")
		);
	}, [listOrder]);
	useEffect(() => {
		const loadDashboard = async () => {
			const data = await getDashboard();
			setDashboard(data);
		};
		loadDashboard();
	  }, []);

	useEffect(()=>{
		const loadDataUser = async() => {
			const data = await fetchListUser();
			setlistUserRecent(data)
		};
		loadDataUser();
    }, [])

	useEffect(()=>{
		const loadDataOrders = async() => {
			const data = await getOrderRecent();
			setlistOrderRecent(data)
		};
		loadDataOrders();
    }, [])

	const formatDate = (dateString) => {
		if (!dateString) return '';
		const date = new Date(dateString);
		const day = date.getDate().toString().padStart(2, '0');
		const month = (date.getMonth() + 1).toString().padStart(2, '0');
		const year = date.getFullYear();
		return `${day}/${month}/${year}`;
	}

	// Chart Data - Tình trạng đơn hàng
	const orderStatusCounts = {
		"Chờ xác nhận": listOrder.filter(o => o.status === "Chờ xác nhận").length,
		"Đã xác nhận": listOrder.filter(o => o.status === "Đã xác nhận").length,
		"Đang giao": listOrder.filter(o => o.status === "Đang giao").length,
		"Hoàn thành": listOrder.filter(o => o.status === "Hoàn thành").length,
		"Đã hủy": listOrder.filter(o => o.status === "Đã hủy").length,
	};

	const chartData = {
		labels: Object.keys(orderStatusCounts),
		datasets: [
			{
				label: 'Số lượng đơn hàng',
				data: Object.values(orderStatusCounts),
				backgroundColor: [
					'rgba(255, 206, 86, 0.6)',
					'rgba(54, 162, 235, 0.6)',
					'rgba(153, 102, 255, 0.6)',
					'rgba(75, 192, 192, 0.6)',
					'rgba(255, 99, 132, 0.6)',
				],
				borderWidth: 1,
			},
		],
	};

	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				position: 'right',
			},
			title: {
				display: true,
				text: 'Tỉ lệ trạng thái đơn hàng'
			}
		}
	};

	return (
		<div className="admin-home-container" style={{ paddingBottom: '50px' }}>
			<header className="admin-header-home">
				<h1 className="header-title">Tổng quan Thống kê</h1>
			</header>

			<div className="stats-container">
				<div className="stats-card">
					<h3>Tổng đơn hàng</h3>
					<p className="stats-value">{listOrder.length > 0 ? listOrder.length : dashboard?.order}</p>
				</div>
				<div className="stats-card">
					<h3>Tổng doanh thu</h3>
					<p className="stats-value text-green-600">{listOrderFinish.reduce((sum, order) => sum + order.total_price, 0).toLocaleString('vi-VN')} đ</p>
				</div>
				<div className="stats-card">
					<h3>Tổng người dùng</h3>
					<p className="stats-value">{dashboard?.user}</p>
				</div>
				<div className="stats-card">
					<h3>Tổng số sản phẩm</h3>
					<p className="stats-value">{dashboard?.book}</p>
				</div>
			</div>

			<div className="home-info-container" style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
				<div className="recent-order" style={{ flex: 2, background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
					<h2 style={{ borderBottom: '2px solid #f0f0f0', paddingBottom: '10px', marginBottom: '20px' }}>Đơn hàng gần đây</h2>
					{listOrderRecent.map((order, key_order)=>{
                        return(
                            <div className="order-item-home" key={key_order} style={{ display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #f0f0f0' }}>
								<div className="order-icon" style={{ background: '#e6f7ff', padding: '10px', borderRadius: '50%', marginRight: '15px', color: '#1890ff' }}>
									<IoMdCart size={'24px'} />
								</div>
								<div className="order-info-wrapper" style={{ flex: 1 }}>
									<div className="order-name-home" style={{ fontWeight: 'bold', fontSize: '16px' }}>{order.recipient_name}</div>
									<div className="order-info-home" style={{ display: 'flex', gap: '15px', marginTop: '5px', color: '#666', fontSize: '14px' }}>
										<span className="order-status-home" style={{ color: order.status === 'Hoàn thành' ? 'green' : 'orange' }}>[{order.status}]</span>
										<span className="order-id-home">Mã: #{order.order_id}</span>
										<span className="order-date-home">{formatDate(order.created_at)}</span>
									</div>
								</div>
								<div className="order-price-home" style={{ fontWeight: 'bold', color: '#ff4d4f', fontSize: '16px' }}>
									{order.total_price.toLocaleString('vi-VN')} đ
								</div>
							</div>
                        )
                    })}
				</div>

				<div style={{ flex: 1, display: 'flex', flexDirection: 'col', gap: '20px' }}>
					<div className="chart-container" style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', height: '350px' }}>
						<Doughnut data={chartData} options={chartOptions} />
					</div>
				</div>
			</div>
		</div>
	);
};
