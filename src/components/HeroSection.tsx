import { ReactTyped } from "react-typed";

export const HeroSection = () => {
  return (
    <div className="flex flex-col max-w-4xl h-screen mx-auto items-center justify-center">
        <div className="text-center">
            <h1 className="uppercase font-black text-black/60 lg:text-lg">Routing Your Network With Us</h1>
            <h1 className="font-extrabold text-5xl tracking-wide pt-4 lg:text-7xl">Grow with Data</h1>
            <div className="flex items-center justify-center pl-50">
                <h1 className="pt-3 lg:text-2xl">Fast, Realiable, Flexible Financing for</h1>
                <ReactTyped
                className="pt-3 lg:text-2xl pl-2"
                strings={["BTB", "SASS", "BTC", ]}
                typeSpeed={120}
                backSpeed={140}
                loop
                >
                    <input type="text" />
                </ReactTyped>
            </div>
            <div className="mt-3">
                <h1 className="text-neutral-400 pt-5 lg:text-xl">
                    Monitor you data networking to increase revenue for BTB, BTC & SASS platforms.
                </h1>
            </div>
        </div>
        <div className="mt-10 lg:mt-20">
            <button className="py-3 px-8  border border-neutral-500 rounded-lg bg-gradient-to-r from-black to-green-700">
                <a href="#">Get Started</a>
            </button>
        </div>
    </div>
  )
}
