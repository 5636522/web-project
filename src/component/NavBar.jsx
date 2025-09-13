import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="h-20 w-screen bg-red-500 border border-red-500 flex items-center px-5 ">
      <div className="logo flex items-center gap-5">
        <p className="text-black font-semibold">Chicken Republic</p>
      </div>

      <ul className="flex gap-3 text-white ml-auto">
        <li>
          <Link to="./" className="hover:text-green-400">
            Home
          </Link>
        </li>
        <li>
          <Link to="./about" className="hover:text-green-400">
            About
          </Link>
        </li>
        <li>
          <Link to="./product" className="hover:text-green-400">
            Product
          </Link>
        </li>
        <li>
          <Link to="./Ser" className="hover:text-green-400">
            Service
          </Link>
        </li>
        <li>
          <Link to="./gallery" className="hover:text-green-400">
            Gallery
          </Link>
        </li>
        <li>
          <Link to="./staf" className="hover:text-green-400">
            Staff
          </Link>
        </li>
        <li>
          <Link to="./contact" className="hover:text-green-400">
            Contact us
          </Link>
        </li>
      </ul>
    </nav>
  );
}






