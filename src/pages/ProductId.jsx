import { Navbar } from '../component/NavBar';
import { FooterPage } from '../component/Footer2';
import { useParams } from 'react-router-dom';
import  { productList } from './productList';

const ProductId = () => {
    const parans =useParams()
    const productItem = productList.find(p=>p.id==parans.product_Id)
  return (
    <main className='bg-gray-100 text-black'>
        <Navbar />
        <div>
            <h1>{productItem.name}</h1>
            <h1>{productItem.description}</h1>
            <h1>GHS{productItem.price}</h1>
            <h1>{productItem.owner}</h1>
            <h1>{productItem.date}</h1>
        </div>


        <FooterPage />
    </main>
  );
};

export default ProductId