"use client"

import Hero from "./Components/LandingPage/hero"
import Footer from "./Components/LandingPage/footer"
import Navbar from "./Components/LandingPage/navbar"
import FeatureCards from "./Components/LandingPage/featurecards"

export default function Landing(){
    return(<div className="p-4">
        <Navbar/>
        <Hero/>
        <FeatureCards/>
        <Footer/>
        </div>
    )
}