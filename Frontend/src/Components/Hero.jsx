
import React from 'react'
import image from "../assets/satellite.png"

const Hero = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between
      gap-10 px-6 md:px-12 py-16 lg:py-24">

      {/* Left Content */}
      <div className="flex flex-col justify-center w-full lg:w-1/2">

        <p className="text-lg md:text-xl text-cyan-400 font-semibold uppercase
          tracking-wider text-center lg:text-left">
          AI Powered Urban Intelligence
        </p>

        <h1 className="text-4xl md:text-5xl lg:text-6xl
          font-extrabold leading-tight py-8 text-center lg:text-left">

          Predict Urban Heat

          <br />

          <span className="text-cyan-400">
            Before it Happens
          </span>

        </h1>

        <p className="text-gray-400 max-w-xl text-base md:text-lg
          leading-8 text-center lg:text-left">

          Analyse heat islands, monitor environmental conditions,
          and receive AI-driven recommendations to build cooler,
          greener and smarter cities.

        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center lg:justify-start
          gap-5 mt-8">

          <button className="bg-cyan-500 text-black font-semibold
            rounded-full px-7 py-3
            hover:bg-cyan-400 hover:scale-105
            transition-all duration-300 shadow-lg shadow-cyan-500/20">

            Explore Dashboard

          </button>

          <button className="border border-cyan-400 text-cyan-400
            rounded-full px-7 py-3 font-semibold
            hover:bg-cyan-400 hover:text-black
            transition-all duration-300">

            Learn More

          </button>

        </div>

      </div>

      {/* Right Image */}
      <div className="w-full lg:w-1/2 flex justify-center">

        <img
          src={image}
          alt="Satellite view of an urban city"
          className="w-full max-w-lg aspect-square object-cover
          rounded-full shadow-2xl shadow-cyan-500/20
          hover:scale-105 hover:-translate-y-2
          transition-all duration-500 cursor-pointer"
        />

      </div>

    </section>
  )
}

export default Hero
