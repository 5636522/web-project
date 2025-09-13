import { createBrowserRouter } from "react-router-dom";
import Homepage from "./pages/Home";
import Contacts from "./pages/Contact";
import Aboutpage from "./pages/About";
import { LoginPage } from "./pages/Login";
import GalleryPage from "./pages/Gallery";
import { MobileNav } from "./pages/MobileNav";
import { Downloader } from "./pages/Downloader";
import { ServicesPage } from "./pages/service";
import ProductsPage from "./pages/Products"; 
import { Navbar } from "./component/NavBar";
import { StaffPage } from "./pages/StaffPage";
import ProductId from "./pages/ProductId";
import { URLPage } from "./pages/URLPage";
 

const router = createBrowserRouter([
    { path: "/nav", element: <Navbar /> },
    { path: "/", element: <Homepage /> },
    { path: "/about", element: <Aboutpage /> },
    { path: "/contact", element: <Contacts /> },
    { path: "/gallery", element: <GalleryPage /> },
    { path: "/ser", element: <ServicesPage /> },
    { path: "/staf", element: <StaffPage /> },
    { path: "/login", element: <LoginPage /> },
    { path: "/mobile", element: <MobileNav /> },
    { path: "/product", element: <ProductsPage /> },
    { path: "/downloader", element: <Downloader /> },
    { path: "/product/:product_Id", element: <ProductId /> },
    { path: "/url", element: <URLPage /> },
]);

export default router;




 