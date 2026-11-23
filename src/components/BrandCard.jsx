import React from 'react'
import logo from "../assets/learnsteer-mark.png"
import { Link } from 'react-router-dom'
function BrandCard({path}) {
  return (
    <>
              <Link to={path} className="text-xl sm:text-2xl font-bold text-brand-ink tracking-tight hover:opacity-90 transition-opacity flex gap-3 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 rounded-md">
               <img src={logo}  className="w-9 h-9 object-contain flex-shrink-0" ></img> <p className="flex flex-col leading-tight">
                      <span className="text-[20px] font-extrabold tracking-[-0.4px] text-brand-ink"> Learn-Steer</span>
                      <span className="text-[11px] font-semibold text-brand-slate">by Sasnaka Sansada</span>
                     </p>
            </Link>
    </>
  )
}

export default BrandCard