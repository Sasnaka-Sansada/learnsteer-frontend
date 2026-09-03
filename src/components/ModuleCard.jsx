import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';


function ModuleCard({icon,title,desc,btntxt,url,color}) {
  console.log(color)
  return (
   <div 
  style={{ borderTopColor: color }} 
  className="module-card rounded-sm p-4 sm:p-6 pt-4 border-t-4 flex flex-col justify-between h-full  bg-white shadow-pill-sm hover:shadow-pill-sm-hover  transition-shadow duration-200"
>
  {/* Top Section: Icon & Title */}
  <div>
    {/* Icon Container */}
    <div className="icon-container mb-4">
      <div 
        className="icon rounded-lg flex justify-center items-center h-12 w-12" 
        style={{ backgroundColor: color + "26" }}
      >
        <FontAwesomeIcon icon={icon} size="xl" style={{ color }} />
      </div>
    </div>

    {/* Title */}
    <h3 className="module-title text-xl sm:text-2xl font-semibold text-brand-ink mb-3 leading-tight">
      {title}
    </h3>

    {/* Description */}
    <div className="content mb-6">
      <p className="module-desc text-sm sm:text-base font-normal text-brand-ink leading-relaxed">
        {desc}
      </p>
    </div>
  </div>

  {/* Button pinned to bottom */}
  <Link to={url} className="module-action-link block w-full mt-auto">
    <button 
      style={{ backgroundColor: color }} 
      className="module-action w-full text-white rounded-lg py-3 px-4 gap-2 font-bold text-sm leading-4 hover:opacity-90 transition-opacity shadow-pill-sm"
    >
      {btntxt}
    </button>
  </Link>
</div>
  )
}

export default ModuleCard