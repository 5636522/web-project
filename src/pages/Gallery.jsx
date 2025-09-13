import { Navbar } from "../component/NavBar";
import image1 from "../../src/assets/Pictures/image1.jpg";
import image2 from "../../src/assets/Pictures/image2.jpg";
import image3 from "../../src/assets/Pictures/image3.jpg";
import image4 from "../../src/assets/Pictures/image4.jpg";
import image5 from "../../src/assets/Pictures/image5.jpg";
import image6 from "../../src/assets/Pictures/image6.jpg";
import image7 from "../../src/assets/Pictures/image7.jpg";
import image8 from "../../src/assets/Pictures/image8.jpg";
import image9 from "../../src/assets/Pictures/image9.jpg";
import image10 from "../../src/assets/Pictures/image10.jpg";
import image11 from "../../src/assets/Pictures/image11.jpg";
import image12 from "../../src/assets/Pictures/image12.jpg";
import image13 from "../../src/assets/Pictures/image13.jpg";
import image14 from "../../src/assets/Pictures/image14.jpg";
import image15 from "../../src/assets/Pictures/image15.jpg";
import image16 from "../../src/assets/Pictures/image16.jpg";
import image17 from "../../src/assets/Pictures/image17.jpg";
import image18 from "../../src/assets/Pictures/image18.jpg";
import image19 from "../../src/assets/Pictures/image19.jpg";
import image20 from "../../src/assets/Pictures/image20.jpg";
import image21 from "../../src/assets/Pictures/image21.jpg";
import image22 from "../../src/assets/Pictures/image22.jpg";
import image23 from "../../src/assets/Pictures/image23.jpg";
import image24 from "../../src/assets/Pictures/image24.jpg";
import image25 from "../../src/assets/Pictures/image25.jpg";
import { FooterPage } from "../component/Footer2";

const GalleryPage = () => {
  const images = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    image10,
    image11,
    image12,
    image13,
    image14,
    image15,
    image16,
    image17,
    image18,
    image19,
    image20,
    image21,
    image22,
    image23,
    image24,
    image25,
  ];

  return (
    <main className="bg-amber-300">
      <div>
        <Navbar />
      </div>
      <div className="grid grid-cols-4 p-4">
        {images.map((img, index) => (
          <img key={index} src={img} className="flex" />
        ))}
      </div>
        <FooterPage />
    </main>
  );
};

export default GalleryPage;
