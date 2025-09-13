export function FooterPage(){
    return(
        <main className="bg-[#0B2433] bg-full w-screen">

            <div className="flex gap-10 items-right w-screen h-90 text-left text-gray-400 text hover:white justify-center p-10">
                <div className="">
                    <h1 class="text-lg font-semibold mb-2">Background</h1>
                <ul className="grid gap-y-3">
                    <li>Etablisment</li>
                    <li>Out phliosophy</li>
                    <li>Rate us</li>
                    <li>partners</li>
                </ul>
                </div>

                <div>
                     <h1 className="text-white">Location</h1>
                <ul className="grid gap-y-3 text-sm space-y-1">
                    <h3> Chicken Repoblic branches@</h3>
                    <li> Tanoso</li>
                    <li>o Tafo</li>
                    <li>o KNUST</li>
                    <li>o Suame</li>
                    <li>o Adum</li>
                </ul>
                </div>

                <div>
                     <h1 className="text-white">Contact</h1>
                <ul className="grid gap-y-3">
                    <li className="flex"> <img src="https://chicken-pub.vercel.app/images/logos/location.svg" alt=""  className="h-8"/>Main branch</li>
                    <li className="flex"> <img src="https://chicken-pub.vercel.app/_next/image?url=%2Fimages%2Flogos%2Fcall.png&w=32&q=75" alt="" />+233 599630620</li>
                    <li>📩wuniliabdul@gmail.com</li>
                </ul>
                </div>

                <div>
                     <h1 className="text-white ">About us</h1>
                <ul className="grid gap-y-3 ">
                    <h3>Staff</h3>
                    <li>Licence</li>
                    <li>Business accreditation</li>
                    <li>FDA</li>
                    <li>Security</li>
                    <li>Hotline</li>
                    <li>Feedback</li>
                </ul>
                </div>
                </div>


                <hr className="w-300" />

                <div className="flex iterm-right justify-center p-5 gap-5 ">
                    <img src="https://chicken-pub.vercel.app/_next/image?url=%2Fimages%2Flogos%2Ffacebook.png&w=128&q=75" alt="Facebook" className="border rounded h-25 bg-gray-400"/>
                    <img src="https://chicken-pub.vercel.app/_next/image?url=%2Fimages%2Flogos%2Fwasap.png&w=128&q=75" alt="Whatapp"  className="border rounded h-25 bg-gray-400" />
                    <img src="https://chicken-pub.vercel.app/_next/image?url=%2Fimages%2Flogos%2Ftwitter.png&w=128&q=75" alt="Twitter" className="border rounded h-25 bg-gray-400" />
                    <img src="https://chicken-pub.vercel.app/_next/image?url=%2Fimages%2Flogos%2Finstagram.png&w=128&q=75" alt="Instagram" className="border rounded h-25 bg-gray-400"/>
                    <img src="https://chicken-pub.vercel.app/_next/image?url=%2Fimages%2Flogos%2Fyoutube.png&w=128&q=75" alt="Youtube" className="border rounded h-25 bg-gray-400" />
                </div>
                <hr />
                <div className="flex justify-center h-20 text-gray-400">
                <p>©Chicken Republic since 2023 - 2025 </p>   <p>All rights reserved</p> 
                </div>

        </main>

    );
};