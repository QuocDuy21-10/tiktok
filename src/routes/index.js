// Layouts
import { HeaderOnly } from '~/components/Layout';
// Pages
import Home from '~/pages/Home';
import Following from '~/pages/Following';
import Profile from '~/pages/Profile';
import Upload from '~/pages/Upload';

// Đưa cấu hình routes ra ngoài: để dễ quản lý
//1. publicRoutes: Dùng cho router ko đăng nhập vẫn xem đc
const publicRoutes = [
    { path: '/', component: Home },
    { path: '/following', component: Following },
    { path: '/profile', component: Profile },
    { path: '/upload', component: Upload, layout: HeaderOnly },
];
//2.privateRoutes: Phải đăng nhập mới vào đc
const privateRoutes = [];
export { publicRoutes, privateRoutes };
