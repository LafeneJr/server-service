import { FaFacebookSquare, FaInstagram, FaTwitch, FaTwitter } from "react-icons/fa"
import { FaSnapchat } from "react-icons/fa6"

export const Footer = () => {
  return (
    <div className="bg-black w-full py-16 px-5 grid lg:grid-cols-3 gap-8 text-neutral-500">
        <div>
            <h1 className="w-full text-3xl font-bold text-green-700 tracking-wide">Server.</h1>
            <p className="py-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore et assumenda odio quas provident numquam, dolore itaque illum doloribus vel enim alias. Maxime perferendis, nemo delectus nihil repellat alias atque!
            </p>
            <div className="flex justify-between md:w-[75%] my-6">
                <FaFacebookSquare size={25} />
                <FaInstagram size={25} />
                <FaTwitter size={25} />
                <FaTwitch size={25} />
                <FaSnapchat size={25} />
            </div>
        </div>
        <div className="lg:col-span-2 flex justify-between">
            <div>
                <h1 className="font-bold text-lg text-neutral-500">Solutions</h1>
                <ul>
                    <li className="py-2 text-sm">Analytics</li>
                    <li className="py-2 text-sm">Optimizations</li>
                    <li className="py-2 text-sm">Networking</li>
                    <li className="py-2 text-sm">Oprations</li>
                </ul>
            </div>

            <div>
                <h1 className="font-bold text-lg text-neutral-500">Solutions</h1>
                <ul>
                    <li className="py-2 text-sm">Analytics</li>
                    <li className="py-2 text-sm">Optimizations</li>
                    <li className="py-2 text-sm">Networking</li>
                    <li className="py-2 text-sm">Oprations</li>
                </ul>
            </div>

            <div>
                <h1 className="font-bold text-lg text-neutral-500">Solutions</h1>
                <ul>
                    <li className="py-2 text-sm">Analytics</li>
                    <li className="py-2 text-sm">Optimizations</li>
                    <li className="py-2 text-sm">Networking</li>
                    <li className="py-2 text-sm">Oprations</li>
                </ul>
            </div>

            <div>
                <h1 className="font-bold text-lg text-neutral-500">Solutions</h1>
                <ul>
                    <li className="py-2 text-sm">Analytics</li>
                    <li className="py-2 text-sm">Optimizations</li>
                    <li className="py-2 text-sm">Networking</li>
                    <li className="py-2 text-sm">Oprations</li>
                </ul>
            </div>
        </div>
    </div>
  )
}
