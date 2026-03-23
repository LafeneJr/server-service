import { Cards } from "./components/Cards"
import { Features } from "./components/Features"
import { Footer } from "./components/Footer"
import { HeroSection } from "./components/HeroSection"
import { Navbar } from "./components/Navbar"
import { Resources } from "./components/Resources"

function App() {

  return (
    <div className="
        top-0 left-0 w-full h-full -z-10
        bg-gradient-to-b from-green-500 via-grey-600 to-blue-900
        bg-[length:400%_400%] animate-bgShift
      ">

        <div className="relative text-white bg-black/40">
          <Navbar />
          <HeroSection />
          <Features />
          <Resources />
          <Cards />
          <Footer />
        </div>  
    </div>
  )
}

export default App
