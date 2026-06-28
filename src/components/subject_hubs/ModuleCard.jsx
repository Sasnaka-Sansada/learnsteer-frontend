import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';


function ModuleCard({icon,title,desc,btntxt,color}) {
  console.log(color)
  return (
    <div style= {{borderTopColor : color}} className="module-card rounded-xl p-6 pt-4  border-t-4 flex flex-col justify-between ">
        {/* Icon related to module card  */}
        <div className="icon-container w-12 h-16 pb-4"><div className="icon rounded-lg flex justify-center items-center h-12 w-12  " style={{backgroundColor: color+"26"}}>
          <FontAwesomeIcon icon={icon} size="xl" style={{ color }}  ></FontAwesomeIcon> </div></div>

        {/* Title of the Module card */}
        <h3 className="module-title text-2xl align-middle font-semibold text-[#191B23] ">{title}</h3>

        {/* Description explaing the modules purpose */}
        <div className="content pb-6">
            <p className="module-desc pb-3 font-normal text-base align-middle text-[#475569]"> {desc} </p>
        </div>

        {/* Button that can enter to each modules */}
        <Link to="/lessonlist" className="module-action-link">
          <button style ={{backgroundColor: color}}  className="module-action w-full text-white  rounded-lg pt-3 pb-3 gap-2 font-bold text-sm leading-4 align-middle "> {btntxt} <i></i> </button>
        </Link>
    </div>
  )
}

export default ModuleCard