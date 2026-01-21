import "./App.css";
import heroImage from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/image-web-3-mobile.jpg";
import retroComputer from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/image-retro-pcs.jpg";
import keyboard from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/image-top-laptops.jpg";
import controller from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/image-gaming-growth.jpg";
import logo from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/logo.svg";
import svg from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/icon-menu.svg";
import heroDesktop from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/image-web-3-desktop.jpg";
import close from "/home/user/code/frontendmentor/news-homepage-main/news/src/assets/images/icon-menu-close.svg";
import { useState } from "react";


function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="">
        <header className="py-3 flex flex-row justify-between">
          <a href="#">
            <img src={logo} alt="logo" className="w-12.5 mb-6" />
          </a>
          <button onClick={()=> setOpen(true)} className="hover:cursor-pointer lg:hidden">
            <img src={svg} alt="menu-logo" className="w-12.5 mb-6" />
          </button>
          <nav className="hidden lg:flex gap-5 mx-5 space-x-10">
            <a href="#" className="">
              Home
            </a>
            <a href="#" className="">
              New
            </a>
            <a href="#" className="">
              Popular
            </a>
            <a href="#" className="">
              Trending
            </a>
            <a href="#" className="">
              Categories
            </a>
          </nav>
        </header>
        {open && (
                  <div className="fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black opacity-40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute right-0 top-0 bottom-0 w-64 bg-white p-6 transform transition-transform">
            <div className="flex justify-end mb-12">
              <button
                onClick={() => setOpen(false)}
                className="rounded-md hover:bg-gray-100"
                aria-label="Close menu"
              >
                <img src={close} alt="mobile menu close button"/>
              </button>
            </div>

            <nav className="flex flex-col gap-4 p-2">
              <a href="#" className="block py-1">Home</a>
              <a href="#" className="block py-1">New</a>
              <a href="#" className="block py-1">Popular</a>
              <a href="#" className="block py-1">Trending</a>
              <a href="#" className="block py-1">Categories</a>
            </nav>
          </aside>
        </div>
      )}
      </div>
      <div className="lg:grid lg:grid-cols-[2fr_1fr] lg:gap-5">
        <section className="lg:h-auto">
          <main className="lg:h-full lg:flex lg:flex-col lg:justify-between">
            <img src={heroImage} alt="hero image" className="lg:hidden" />
            <img
              src={heroDesktop}
              alt="hero Desktop image"
              className="hidden lg:block lg:h-full"
            />
            <div className="lg:flex lg:flex-row">
              <h1 className="font-extrabold text-5xl mt-7 lg:flex-2">
                The Bright Future of Web 3.0?
              </h1>
              <div className="lg:flex-2 ">
                <p className="mt-7 leading-7">
                  We dive into the next evolution of the web that claims to put
                  the power of the platforms back into the hands of the people.
                  But is it really fulfilling its promise?
                </p>
                <button className="bg-red p-2 px-6 font-bold mt-7 tracking-widest">
                  <a href="#">READ MORE</a>
                </button>
              </div>
            </div>
          </main>
        </section>
        <section className="mt-15 lg:mt-0">
          <article className="bg-darkblue text-white p-5">
            <article>
              <h2 className="font-bold text-orange-300 text-3xl mt-2">New</h2>
              <h3 className="mt-7 mb-2 text-xl font-semibold">
                Hydrogen VS Electric Cars
              </h3>
              <p className="font-light text-grayblue leading-7">
                Will hydrogen-fueled cars ever catch up to EVs?
              </p>
              <hr className="mt-7" />
            </article>
            <article className="mt-7">
              <h3 className="mb-2 text-xl font-semibold">
                The Downsides of AI Artistry
              </h3>
              <p className="font-light text-grayblue leading-7">
                What are the possible adverse effects of on-demand AI image
                generation?
              </p>
              <hr className="mt-7" />
            </article>
            <article className="mt-7">
              <h3 className="mb-2 text-xl font-semibold">
                Is VC Funding Drying Up?
              </h3>
              <p className="font-light text-grayblue leading-7">
                Private funding by VC firms is down 50% YOY. We take a look at
                what that means.
              </p>
            </article>
          </article>
        </section>
      </div>
      <section className="mt-15 lg:mt-5 lg:flex lg:flex-row lg:content-center">
        <figure className="flex flex-row gap-6 lg:mt-7 w-full h-48">
          <img
            src={retroComputer}
            alt="computer"
            className="w-full h-full object-cover"
          />
          <figcaption aria-hidden className="hidden">
            Retro PCs
          </figcaption>
          <div className="flex flex-col align-top">
            <h2 className="font-bold text-red text-3xl text-start">01</h2>
            <h3 className="mt-2 text-xl font-semibold">Reviving Retro PCs</h3>
            <p className="font-light text-darkgrayblue leading-7">
              What happens when old PCs are given modern upgrades?
            </p>
          </div>
        </figure>
        <figure className="flex flex-row gap-6 mt-7 w-full h-48">
          <img
            src={keyboard}
            alt="computer"
            className="w-full h-full object-cover"
          />
          <figcaption aria-hidden className="hidden">
            Retro PCs
          </figcaption>
          <div className="flex flex-col">
            <h2 className="font-bold text-red text-3xl">01</h2>
            <h3 className="mt-2 text-xl font-semibold">
              Top 10 Laptops of 2022
            </h3>
            <p className="font-light text-darkgrayblue leading-7">
              Our best picks for various needs and budgets.
            </p>
          </div>
        </figure>
        <figure className="flex flex-row gap-6 mt-7 w-full h-48">
          <img
            src={controller}
            alt="computer"
            className="w-full h-full object-cover"
          />
          <figcaption aria-hidden className="hidden">
            Retro PCs
          </figcaption>
          <div className="flex flex-col">
            <h2 className="font-bold text-red text-3xl">01</h2>
            <h3 className="mt-2 text-xl font-semibold">The Growth of Gaming</h3>
            <p className="font-light text-darkgrayblue leading-7">
              How the pandemic has sparked fresh opportunities.
            </p>
          </div>
        </figure>
      </section>
    </>
  );
}

export default App;
