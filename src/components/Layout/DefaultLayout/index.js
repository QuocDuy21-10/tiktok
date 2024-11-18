import Header from '~/components/Layout/components/Header';
import SideBar from './SideBar';
function DefaultLayout({ children }) {
    // Children là pages
    return (
        <div>
            {/* Header là thành phần tĩnh */}
            <Header />
            <div className="container">
                {/* SideBar là thành phần tĩnh */}
                <SideBar />
                <div className="content">{children}</div>
            </div>
        </div>
    );
}

export default DefaultLayout;
