import config from '~/config';

// Layouts
import { HeaderOnly } from '~/layouts';
// Pages
import Home from '~/pages/Home';
import Following from '~/pages/Following';
import Profile from '~/pages/Profile';
import Upload from '~/pages/Upload';
import Search from '~/layouts/components/Search';
import Live from '~/pages/Live';

// Đưa cấu hình routes ra ngoài: để dễ quản lý
//1. publicRoutes: Dùng cho router ko đăng nhập vẫn xem đc
const publicRoutes = [
    { path: config.routes.home, component: Home },
    { path: config.routes.following, component: Following },
    { path: config.routes.live, component: Live },
    { path: config.routes.profile, component: Profile },
    { path: config.routes.upload, component: Upload, layout: HeaderOnly },
    { path: config.routes.search, component: Search, layout: null },
];
//2.privateRoutes: Phải đăng nhập mới vào đc
const privateRoutes = [];
export { publicRoutes, privateRoutes };
