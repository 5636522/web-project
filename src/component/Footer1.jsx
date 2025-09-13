export function Footer() {
  return (
    <>
      <div className="bg-gradient-to-br from-black to-red-900 h-160">
        <section className="flex gap-40 p-20 text-gray-300">
          <div className="items-start grid text-left">
            <h3 className="font-semibold  text-gray-400">// Product</h3>
            <ul className=" mt-2 space-y-1 text-block hover:text-blue-400 cursor-pointer">
              <li className="">What's New</li>
              <li>Design</li>
              <li>Collaboration</li>
              <li>Prototying</li>
              <li>Developer Handoff</li>
              <li>All features</li>
            </ul>
          </div>
          <div className="grid gap-4 text-left">
            <h3 className="text-gray-400 font-semibold">// Support</h3>
            <ul className="mt-2 space-y-1 text-block hover:text-amber-200 cursor-pointer">
              <li>Download and install</li>
              <li>Help Center</li>
              <li>Sopport Community</li>
              <li>Enterprise Support</li>
              <li>Documentation</li>
              <li>Community Forum</li>
            </ul>
          </div>

          <div className="grid gap-4 text-left">
            <h3 className="text-gray-400 font-sm">// Resources</h3>
            <ul className="mt-2 space-y-1 grid gap-1 text-block hover:text-red-400 cursor-pointer">
              <li>Our Blog</li>
              <li>Extensions & Plugins</li>
              <li>Pricing</li>
              <li>Roadmap</li>
              <li>Newsletter</li>
            </ul>
          </div>
          <div className="grid gap-4 text-left">
            <h3 className="text-gray-400 font-semibold grid">// Abouts</h3>
            <ul className="mt-2 space-y-1 text-block hover:text-green-400 cursor-pointer">
              <li>About US</li>
              <li>Careers</li>
              <li>Events</li>
              <li>Partners</li>
              <li>Security</li>
            </ul>
          </div>
        </section>
        <hr className="my-8 border-gray-700" />

        <div className="p-5 flex  flex-col sm:flex-row max-w-4x1 mx-auto gap-8 text-white text-sm ">
          <div className="flex-1 space-y-4">
            <h4 className="font-semibold text-sm text-left ">Never miss an update</h4>

            <div className="flex-1 space-y-4  text-gray-300 justification-start">
              <p className="text-gray-400  p-5 flex  flex-col sm:flex-row max-w-4x1 mx-auto gap-8 text-sm text-left ">
                Get all the latest news, blog posts and product updates
                Viroka.Delaver directly to your inbox. we'l rarely send more
                than once email a month.
              </p>
              <p className="font-senibold text-left">
                @2024 Viroka, Desined by Abdul
              </p>
            </div>
          </div>

          <div className="itens-left">
            <form className="flex flex-col sm:flex-row gap-2 sm:items-center">
              <input
                type="email"
                id="email"
                placeholder="example@gmal.com"
                className="px-4 py-2 rounded-md bg-transparent border  text-white placeholder-gray-400
                outline-none w-full sm:w-auto"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-white text-black font-semibold rounded-md"
              >
                <a href="">Join</a>
              </button>
            </form>
            <label className="flex items-center space-x-2 mt-2 text-gray-500">
              <input type="checkbox" />
              <span>I agree to receive markeing emails from viroka</span>
            </label>
            <div className="flex flex-col sm:flex-row justify-between items-center mt-6 text-gray-500">
              <p>
                @2024 viroka, Disign by <span>Abdul-Rahat</span>
              </p>
            </div>
            <div className="space-x-4 mt-2 sm:mt-0">
              <a href="">Priacy Policy</a>
              <a href="" className="p-20">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
