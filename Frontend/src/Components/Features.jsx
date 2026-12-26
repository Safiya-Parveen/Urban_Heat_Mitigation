import React from 'react';
import { Thermometer,Brain,Trees,Leaf } from "lucide-react";

const Features = () => {
  return (
    <div>
       <h1 className='text-white text-center font-extrabold text-3xl py-8 '> Why Choose UrbanHeat AI?</h1>
       <section className='flex flex-col text-center justify-between'>
        <ul className='flex justify-between'>
            <li className=' text-center text-white py-5 font-extrabold bg-[#111827] border-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/20 cursor-pointer rounded-4xl transition-all duration-300 hover:-translate-y-6 hover-scale-105 gap-7'>
             {/* <Thermometer className="w-12 h-12 text-red-500 flex justify-center "/>  */}
              🌡️ Real Time Monitoring
                <p className='py-5 px-5 font-semibold'>
                    Monitor temperature,humidity,air quality,and heat index in real time</p>
            </li>
            <li className='text-white text-center font-extrabold py-5 text-1xl bg-[#111827] border-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/20 rounded-4xl cursor-pointer hover:border-[#38BDF8] transition-all duration-300 hover:-translate-y-6 hover-scale-105'> 🧠 AI Heat Prediction
                {/* <Brain className='w-12 h-12 text-red-500'/> */}
                <p className='py-5 px-5 font-semibold'>Predict future heat hotspots using machine learning</p>
            </li>
            <li className='text-white font-extrabold text-center rounded-4xl py-5 bg-[#111827] border-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/20 cursor-pointer transition-all duration-300 hover:-translate-y-6 hover-scale-105'>
                <div className='flex flex-col text-center'>
                    {/* <Leaf className='text-green-700 w-12 h-12 mb-4'/> */}
                 🌿 Smart Mitigation
                <p className='py-5 px-5 font-semibold'>Receive AI recommendations like tree plantation, cool roofs, and water bodies</p></div>
            </li>
        </ul>
       </section>
    </div>
  )
}

export default Features
