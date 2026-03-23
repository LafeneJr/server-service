import { useState } from "react";
import { navItems } from "../constants"
import { IoIosMenu } from "react-icons/io";
import { BiX } from "react-icons/bi";

export const Navbar = () => {
    const [mobileDrop, setMobileDrop] = useState(false)

    const toggleNavbar = () => {
        setMobileDrop(!mobileDrop)
    }

  return (
    <nav className="w-full h-15 border-b border-neutral-500  bg-black sticky top-0 z-50">
        <div className="container flex pt-3 justify-between lg:justify-evenly items-center mx-auto">
            <h1 className="text-2xl font-extrabold tracking-wide text-green-700">Server.</h1>
            <ul className="hidden lg:flex space-x-5">
                {navItems.map((items, index) => (
                    <li key={index} className="hover:border border-green-900 p-1 rounded-md">
                        <a href={items.href}>{items.label}</a>
                    </li>
                ))}
            </ul>

            <div className="hidden lg:flex space-x-4">
            <a href="#" className="border border-green-700 p-2 rounded-md hover:bg-green-900 duration-500">Sign in</a>
            <a href="#" className="border border-neutral-500 p-2 rounded-md bg-green-900">Create Account</a>
            </div>

            <div className="lg:hidden">
                <button onClick={toggleNavbar}>
                    {mobileDrop ? <BiX /> : <IoIosMenu size={20} />}
                </button>
            </div>
                
                
            {mobileDrop && (
                <div className="fixed left-0 top-0 z-20 bg-black/70  w-[40%] h-[100%] flex flex-col lg:hidden">
                    <ul className="pt-20 pl-10">
                        {navItems.map((item, index) => (
                            <li key={index} className="py-4 border-b border-white">
                                <a href={item.href}>{item.label}</a>
                            </li>
                        ))}
                    </ul>

                    <div className="mx-auto  mt-10">
                        <button className="space-x-3 flex flex-col space-y-2">
                        <a href="#" className="border border-green-700 p-2 rounded-md">Sign in</a>
                        <a href="#" className="border border-neutral-500 p-2 rounded-md bg-green-900 ">Create Account</a>
                        </button>
                    </div>
                </div>
            )}
        </div>
    </nav>
  )
}
