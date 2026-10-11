import React from 'react'

function PageLoading(props) {
  return (
     <div className={`w-full  flex justify-center items-center ${props.className}`}>
             <p className="text-xl text-center">{props.message}</p>
          </div>
  )
}

export default PageLoading