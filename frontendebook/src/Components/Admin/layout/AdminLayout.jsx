import React from 'react';
import { Outlet } from 'react-router-dom';
import './AdminLayout.scss';
import AdminHeader from '../Header/AdminHeader';
import Sidebar from '../Sidebar/Sidebar';

const AdminLayout = ({ children, ...props }) => {
    return (
        <div {...props}>
            <div className="admin-layout">
				<Sidebar />
				<div className="admin-main-content">
					<AdminHeader/>
					<div className="admin-content">
						{children || <Outlet />}
					</div>
				</div>
        	</div>
        </div>
    );
};

export default AdminLayout;
