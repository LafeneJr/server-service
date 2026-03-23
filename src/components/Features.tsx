import timelap from '../assets/timelap.png';

export const Features = () => {
  return (
    <div className="w-full items-center justify-center mt-15  bg-white text-black">
        <div className="max-w-5xl py-10 mx-auto grid md:grid-cols-2">
            <img className='rounded-xl w-120 h-100 mx-auto lg:mx-0' src={timelap} alt='#' />
            <div className='flex flex-col justify-center mt-2 mx-10 lg:mx-0'>
            <h1 className='font-extrabold text-xl text-green-800 uppercase'>Data networking dashboard</h1>
            <h1 className='font-bold py-3 text-2xl md:text-3xl sm:text-2xl'>Manage  Data Networking Center</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ea obcaecati debitis nam,
                velit eveniet sapiente voluptas blanditiis officia eos voluptates,
                ipsam pariatur minus cum! Reprehenderit quis saepe nisi rerum facere?
                </p>
            <button className="py-3 mt-5 border border-neutral-500 rounded-lg bg-gradient-to-l from-black to-green-700 text-white hover:scale-105 duration-300">
                <a href="#">Get Started</a>
            </button>
            </div>
        </div>
    </div>
  )
}
