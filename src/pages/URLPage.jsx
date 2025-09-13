import { Link } from "react-router-dom";


export const URLPage = () => {
  return (
    <main className="text-black">

    <div className="bg-white h-286 w-full">
      <div className="border shadow text-black flex w-full justify-center  border-white">
        <ul className="bg-white h-10 p-1 gap-5 mr-30  border-white shodow justify-start flex mt-5">
            <li><Link to="home">Home</Link></li>
            <li><Link to="url_checker">URL Checker</Link></li>
            <li><Link to="custom_url">Customize URL</Link></li>
        </ul>
        <select name="" id="" placeholder="English" className="border-white justify-items-end h-10 mt-3  ml-200" >
          <option value="">English</option>
          <option value="">Akan</option>
          <option value="">Ewe</option>
        </select>
        </div>

        <div>
        <h1>URL Shortener!</h1>
        <h2>Create and Share Short URL!</h2>
        <input type="text" placeholder="URL" className="border-blue-500 w-120 h-8 border-4 " /> <button className="h-10 w-70 p-4  bg-blue-600 ">Shorten URL</button>
        <p className="text-left ml-25 w-270 justify-center">

            <h2 className="font-extrabold">What Is URL Shortener Service?</h2>
            A URL Shortener service converts long web addresses into shorter, shareable links. These compact links fit within
             character limits and look 
            professional, redirecting users to the original URL. Popular for social media, blogs, websites, forums and 
            marketing, they simplify sharing and track link performance.

            <h2 className="font-extrabold">What You Can Do With URL Shortener Service?</h2>
            A URL shortener service converts long web addresses into concise, shareable links, ideal for platforms with 
            character limits. These services often include features like click tracking, analytics, and custom branding.
             They improve URL readability, boost engagement, and help businesses monitor link performance.

            <h2 className="font-extrabold">How To Use URL Shortener Service?</h2>
            Using a URL shortener is simple, copy the long URL, paste it into the service's input box,
             and click "Shorten URL" to generate a compact link. Customize it for branding if needed, then share it and 
             track performance if analytics are available.

        </p>
 
            <main className="flex flex-wrap flex-1/12  gap-10 justify-center">
          <ul className="w-80 justify-center" >
               <img src="./url_image/toms.png" alt="" className="h-20 ml-25 justify-center"/>     
            <h2 className="font-extrabold">Easy</h2>
            <p>ShortURL is easy and fast, enter the long link to get your shortened link</p>
          </ul>


          <ul className="w-80">
               <img src="/url_image/varf.jpg" alt="" className="h-20 ml-32"/>
            <h2 className="font-extrabold">Shortened</h2>
            <p>Use any link, no matter what size, ShortURL always shortens</p>
          </ul>


          <ul className="w-80">
               <img src="./url_image/vall.png" alt="" className="h-14 ml-32"/>
            <h2 className="font-extrabold">Secure</h2>
            <p>It is fast and secure, our service has HTTPS protocol and data encryption</p>
          </ul>


          <ul className="w-80">
               <img src="./url_image/statis.png" alt="" className="h-20 ml-32"/>
            <h2 className="font-extrabold">Statistics</h2>
            <p>Check the number of clicks that your shortened URL received</p>
          </ul>

          <ul className="w-80">
               <img src="./url_image/han.png" alt=""  className="h-20 ml-32"/>
            <h2 className="font-extrabold">Reliable</h2>
            <p>All links that try to disseminate spam, viruses and malware are deleted</p>
          </ul>

          <ul className="w-80">
            <img src="./url_image/compu.png" alt="" className="h-25 ml-32"/>
            <h2 className="font-extrabold">Devices</h2>
            <p>Compatible with smartphones, tablets and desktop</p>
          </ul>

     

          <ul className="w-80">
               <img src="./url_image/se.jpg" alt="" className="h-20 ml-32"/>
            <h2 className="font-extrabold">Check URL</h2>
            <p>Check your Shorted URL before redirecting.</p>
          </ul>


          <ul className="w-80">
               <img src="./url_image/image.png" alt=""  className="h-20 ml-32"/>
            <h2 className="font-extrabold">Customize URL</h2>
            <p>Customize your URL for better readability.</p>
          </ul>


          <ul className="w-80">  
            <img src="./url_image/more.png" alt="" className="h-20 ml-32"/>
         <h2 className="font-extrabold">More</h2>
            <p>More tools may be coming.</p>
          </ul>
          </main>
  

        <div className="flex  justify-center gap-5 mt-3" >
          <ul className="grid border border-white shadow-2xl h-20 w-60 p-4">
            <label htmlFor="" className="text-blue-800">1,578</label>
            <label htmlFor="">Today Shortened URL</label>
          </ul>
          <ul className="grid border border-white shadow-2xl h-20 w-60 p-4">
            <label htmlFor="" className="text-green-700">14,572</label>
            <label htmlFor="">Today URL Views</label>
          </ul>
          <ul className="grid border border-white shadow-2xl h-20 w-60 p-4">
            <label htmlFor="" className="text-blue-400">100K+</label>
            <label htmlFor="">Total Shortened URL</label>
          </ul>
          <ul className="grid border border-white shadow-2xl h-20 w-60 p-4">
            <label htmlFor="" className="text-orange-300">4M+</label>
            <label htmlFor="">Total URL Views</label>
          </ul>
        </div>
        <hr className="text-gray-400 mt-5 w-250 justify-start ml-45"/>
        <div className="flex gap-5 mt-10 ml-20 ">
          <p>© 2025 - 2025 - URL Shortener</p>
          <Link to="" > - Privacy Policy</Link>
          <Link to="">Terms of Service</Link>
          <Link to=""> Disclaime</Link>
          <Link to="">About us</Link>
          <Link to="">Contact Us</Link>
        </div>

        
        </div>
        </div>

  
    </main>
  );
};
