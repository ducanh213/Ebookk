import Header from "../../../../Components/User/Header/header";
import Footer from "../../../../Components/User/Footer/footer";
import { Outlet } from "react-router-dom";

const MasterLayout = ({ children, ...props }) => {
    return (
        <div {...props}>
            <Header />
            {children || <Outlet />}
            <Footer />
        </div>
    );
};

export default MasterLayout;
