import { useState } from "react";
import { Link } from "react-router-dom";

export function MobileNav() {
  const [isOpen, setOpen] = useState(false);
  
  return (
    <main className="w-full bg-amber-200">
      <nav className="h-16 bg-amber-400 p-4 flex items-center justify-between">
        <div className="text-xl font-bold text-white">Logo</div>
        
        <button 
          onClick={() => setOpen(!isOpen)} 
          className="h-10 w-10 bg-amber-600 text-white rounded-md flex items-center justify-center focus:outline-none"
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>
      
      {isOpen && (
        <div className="bg-amber-400 shadow-lg">
          <ul className="flex flex-col p-4 space-y-4">
            <li>
              <Link 
                to="/" 
                className="block text-white hover:text-green-400 py-2 px-4 rounded transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className="block text-white hover:text-green-400 py-2 px-4 rounded transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                to="/services" 
                className="block text-white hover:text-green-400 py-2 px-4 rounded transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                Services
              </Link>
            </li>
            <li>
              <Link 
                to="/gallery" 
                className="block text-white hover:text-green-400 py-2 px-4 rounded transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link 
                to="/staff" 
                className="block text-white hover:text-green-400 py-2 px-4 rounded transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                Staff
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className="block text-white hover:text-green-400 py-2 px-4 rounded transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </main>
  );
}




/*import { useState } from "react";
import { Link } from "react-router-dom";


export function MobileNav (){
    const [isOpene, setOpen] = useState(false);
    return(
        <main className="h-100 w-full bg-amber-200 p-15">
        <nav className="h-20 w-300 bg-amber-400 p-6 border flex gap-4 justification-center">
            <button onClick={() => setOpen(!isOpene)} className="h-10 ">
                menu
            </button>
            {isOpene &&(
                <ul className="flex gap-3 text-black ml-180 ">
          <li className="text-black">
            <Link to="./" className=" text-white  hover:text-green-400 ">
              Home
            </Link>
          </li>
          <li>
            <Link to="./about" className=" text-white hover:text-green-400 ">
              About
            </Link>
          </li>
          <li>
            <Link to="./services" className="hover:text-green-400">
              Services
            </Link>
          </li>
          <li>
            <Link to="./gallery" className="hover:text-green-400">
              Gallery
            </Link>
          </li>
          <li>
            <Link to=""  className="hover:text-green-400">Staff</Link>
          </li>
          <li>
            <Link to=""  className="hover:text-green-400">Contact us</Link>
          </li>
        </ul>

            

            )}



        </nav>
            </main>
    );
};*/