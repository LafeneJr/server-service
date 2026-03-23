export const Resources = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center">
        <div className="max-w-6xl py-10 px-5 lg:px-2 grid lg:grid-cols-3">
            <div className="lg:col-span-2 my-4">
                <h1 className="md:text-3xl text-2xl font-bold py-2">Want tips and tricks to help optimize your data networking flow?</h1>
                <p>Sign up to our Newslatter and stay up to date</p>
            </div>
            <div className="my-4">  
                <input 
                className="bg-white p-3 flex w-full rounded-lg text-black"
                type="text"
                placeholder="Enter Email"
                />
                <button className="py-3 px-5 mt-5 border border-neutral-500 rounded-lg bg-gradient-to-l from-black to-green-700 text-white hover:scale-105 duration-300">
                    <a href="#">Notify Me</a>
                </button>
                <p className="text-neutral-400">We care about the protection of your data. Read our {' '}
                    <span className="text-black font-medium">Privacy Policy.</span> 
                </p>
            </div>
        </div>
    </div>
  )
}
