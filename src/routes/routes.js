import configs from '~/configs';

// Layouts
import { FullSpace, FollowingLayout } from '~/layouts';
// Pages
import { Home, Following, Upload, Profile, Live, SearchDetails } from '~/pages';
import Search from '~/layouts/layoutComponents/Header/Search';

// Đưa cấu hình routes ra ngoài: để dễ quản lý
//1. publicRoutes: Dùng cho router ko đăng nhập vẫn xem đc
const publicRoutes = [
    { path: configs.routes.home, component: Home },
    { path: configs.routes.live, component: Live, layout: FullSpace },
    {
        path: configs.routes.following,
        component: Following,
        layout: FollowingLayout,
    },
    { path: configs.routes.profile, component: Profile, layout: FullSpace },
    { path: configs.routes.upload, component: Upload, layout: null },
    { path: configs.routes.search, component: Search, layout: null },
    { path: configs.routes.search, component: SearchDetails },
    { path: configs.routes.notFound, component: Home },
];
//2.privateRoutes: Phải đăng nhập mới vào đc
const privateRoutes = [];
export { publicRoutes, privateRoutes };
