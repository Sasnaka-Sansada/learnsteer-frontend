import React from 'react'

function PageLoading({message}) {
  return (
     <div className="w-full h-screen flex justify-center items-center">
             <p className="text-xl">{message}</p>
          </div>
  )
}

export default PageLoading