import React from 'react'

const Footer_2 = () => {
  return (
    <div className='flex flex-row py-8 px-10 lg:px-12 bg-white'>
        <div className='flex-1'>
            <h3 className='text-2xl font-bold text-[#0B56D2] tracking-tight'>Learn Steer</h3>
            <div className='text-sm text-gray-600 mt-2 space-y-1'>
                <p>© 2024 Learn Steer Sri Lanka.</p>
                <p>Empowering the next generation of</p>
                <p>Scholars</p>
            </div>
        </div>
        <div className='flex-1 flex items-center justify-end'>
            <ul className='text-sm text-gray-600 flex flex-row space-x-6'>
                <li>privacy policy</li>
                <li>Terms of Service</li>
                <li>Help Center</li>
                <li>Contact Us</li>
            </ul>
        </div>
    </div>
  )
}

export default Footer_2