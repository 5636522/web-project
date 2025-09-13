import { DevicesList } from "../component/PhonePage";
import { Footer } from "../component/Footer1";
import { Navbar } from "../component/NavBar";
import { Product } from "../component/ProductPage";
import Contacts from "./Contact";
import { FooterPage } from "../component/Footer2";
import GalleryPage from "./Gallery";
import { LoginPage } from "./Login";
import { MobileNav } from "./MobileNav";
import { Downloader } from "./Downloader";
import { URLPage } from "./URLPage";
import DevOps from "./Devops";



const Homepage = () => (
  <main>
    <div className="grid ">
      <div>
        <Navbar />
        <DevicesList />
        <Product />
      </div>

      <div className="">
        <LoginPage />
        <MobileNav />
        <Downloader />
        <URLPage />
        <DevOps />
        <Footer />
        <FooterPage/>
      </div>
    </div>
  </main>
);
export default Homepage;
