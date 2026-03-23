import { cardItems } from "../constants"

export const Cards = () => {
  return (
    <div className="w-full mt-10 text-black">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap">
            {cardItems.map((option, index) => (
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2 ">
                    <div className="p-10 border border-neutral-700 rounded-xl bg-gradient-to-b from-black/50 to-green-700 hover:scale-105 duration-300">
                        <p className="text-4xl mb-0">
                            {option.title}
                            {option.title === "Pro" && (
                                <span className="text-green-700 bg-clip-text text-xl md-4 ml-2">
                                    [Most Popular]
                                </span>
                            )}
                        </p>
                        <p className="mb-8">
                            <span className="text-5xl mt-6 mr-2">{option.price}</span>
                            <span className="text-neutral-400 tracking-tight">/Month</span>
                        </p>
                        <ul>
                            {option.features.map((features, featureIndex) => (

                                <li key={featureIndex} className="mt-8 flex items-center">
                                <span className="ml-2">{features}</span>
                            </li>
                            ))}
                        </ul>
                        <a className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-20 tracking-tight text-xl hover:bg-green-900 border border-black bg-white rounded-2xl transition duration-200">
                            Subscribe
                        </a>
                    </div>
                </div>
            ))}
        </div>
        </div>
    </div>
  )
}
