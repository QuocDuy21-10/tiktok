import configs from '~/configs';

// Layouts
import { HeaderOnly } from '~/layouts';
// Pages
import { Home, Following, Upload, Profile, Live } from '~/pages';
import Search from '~/layouts/layoutComponents/Header/Search';

// Đưa cấu hình routes ra ngoài: để dễ quản lý
//1. publicRoutes: Dùng cho router ko đăng nhập vẫn xem đc
const publicRoutes = [
    { path: configs.routes.home, component: Home },
    { path: configs.routes.following, component: Following },
    { path: configs.routes.live, component: Live },
    { path: configs.routes.profile, component: Profile },
    { path: configs.routes.upload, component: Upload, layout: HeaderOnly },
    { path: configs.routes.search, component: Search, layout: null },
];
//2.privateRoutes: Phải đăng nhập mới vào đc
const privateRoutes = [];
export { publicRoutes, privateRoutes };
