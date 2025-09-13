import { useNavigate } from "react-router-dom";
import { FooterPage } from "../component/Footer2";
import { Navbar } from "../component/NavBar";
import { productList } from "./productList";

export default function ProductsPage() {
  return (
    <main className="">
        <Navbar />
      <div className="w-screen flex items-center gap-6 p-6 flex-wrap bg-gray-200">

        {productList.map((product) => (
          <Product
            key={product.id}  
            price={product.price}
            description={product.description}
            date={product.date}
            owner={product.owner}
            name={product.name}
            id={product.id}
          />
        ))}
      </div>
      <FooterPage />
    </main>
  );
}

export const Product = (props) => {
  const navigate = useNavigate();
  return (
    <main className=" p-4 flex items-center flex-wrap gap-6">
      <div className="bg-gray-200 text-black w-56 shadow-2xl border border-gray-200 rounded-2xl p-4  flex flex-col justify-center items-center">
        <p className="font-semibold text-lg">{props.name}</p>
        <p>{props.description}</p>
        <p className="italic text-xs">{props.date}</p>
        <p className=" bg-gray-200 p-2 rounded w-fit ">GHS{props.price}</p>
        <p className="font-thin">{props.owner}</p>
        <button
          onClick={() => {
            navigate("/product/" + props.id); 
          }}
          className="bg-purple-500 text-white rounded hover:bg-opacity-80"
        >
          Details
        </button>
      </div>
    </main>
  );
};

 
 