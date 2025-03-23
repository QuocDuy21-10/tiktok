import { Fragment } from 'react';
// Tải cơ chế router
import { HashRouter, Routes, Route } from 'react-router-dom';
import { publicRoutes } from '~/routes';
import { DefaultLayout } from '~/layouts';
import ScrollToTop from './components/ScrollToTop';
function App() {
    return (
        <HashRouter>
            <div className="App">
                <ScrollToTop />
                <Routes>
                    {publicRoutes.map((route, index) => {
                        const Page = route.component;
                        let Layout = DefaultLayout;
                        // Nếu mà có layout
                        if (route.layout) {
                            Layout = route.layout;
                            // Nếu layout = null thi khong hien thi layout
                        } else if (route.layout === null) {
                            Layout = Fragment;
                        }
                        return (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    <Layout>
                                        <Page />
                                    </Layout>
                                }
                            />
                        );
                    })}
                </Routes>
            </div>
        </HashRouter>
    );
}

export default App;
