import React from 'react'
import Navbar from '../components/Navbar'
import img1 from '../assets/images/home-img1.png'
import { FaArrowRight } from "react-icons/fa";
import { FaRegPlayCircle } from "react-icons/fa";


const Home = () => {
  return (
    <div>
      <Navbar />
      <div className='flex flex-row items-center gap-8 px-8 py-12'>
        <div className='flex-1 space-y-2'>
          <h1 className='text-6xl font-bold leading-tight'>Free A/L Students</h1>
          <h1 className='text-6xl font-bold leading-tight'>Sri Lanka - <span className='text-sky-600'>Learn</span></h1>
          <h1 className='text-6xl font-bold leading-tight'> <span className='text-sky-600'>Smarter.</span>Score</h1>
          <h1 className='text-6xl font-bold leading-tight'>Higher.</h1>
          
          <p>
            The all-in-one free self-learning portal for Sri Lankan A/L students -
            videos, past papers, revision notes & mock exams.
          </p>

          <div className='btn-sec flex flex-row items-center gap-4 mt-6'>
            <button className='btn-primary flex flex-row items-center gap-2 bg-[#004AC6] text-white px-6 py-3 rounded-lg hover:bg-[#003A9E] transition duration-300'>
                Get Started
                <FaArrowRight />
            </button>
            <button className='btn-secondary flex flex-row items-center gap-2 border bg-[#F3F3FE] border-[#C3C6D7] px-6 py-3 rounded-lg hover:bg-[#003A9E] hover:text-white transition duration-300'>
                <FaRegPlayCircle />
                Watch Demo
            </button>
          </div>
        </div>
        <div className='flex-1 '>
          <img className='w-[500px] h-auto' src={img1} alt="home-img" />
        </div>
      </div>
    </div>
  )
}

export default Home