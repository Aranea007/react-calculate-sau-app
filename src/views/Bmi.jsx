import React from 'react'
import bmi from './../assets/bmi.png'
import { Link } from 'react-router-dom'

export default function Bmi() {
  return (
    <div className='w-3/5 mx-auto mt-20 flex flex-col items-center 
    shadow-lg rounded-lg p-10'>
      {/*ส่วนหัว */}
      <h1 className='text-2xl font-bold'>BMI Calculator</h1>
      <h3 className='text-gray-500'>คำนวน BMI</h3>
      <img src={bmi} alt="bmi" className='w-20 mt-5' />

      {/*Input */}
      <div className='w-full mt-5'>
        <h3 className=''>ป้อนน้ำหนัก (กิโลกรัม) </h3>
        <input type="number" placeholder='เช่น 65'
          className='w-full border border-gray-400 rounded p-2 mb-3' />
        <h3 className=''>ป้อนส่วนสูง (เซนติเมตร) </h3>
        <input type="number" placeholder='เช่น 170'
          className='w-full border border-gray-400 rounded p-2 mb-3' />
      </div>

      {/*คำนวน */}
      <button className='w-full bg-blue-600 mt-5 p-3 rounded cursor-pointer 
                        hover:bg-blue-800 text-white font-bold'>
        <h3>คำนวน BMI</h3>
      </button>
      <button className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer 
                        hover:bg-gray-500 text-white font-bold'>
        <h3>รีเซต</h3>
      </button>

      {/*ผลการคำนวน */}
      <div className='flex mt-5 gap-2 items-center'>
        <h3>ค่า BMI ที่คำนวนได้</h3>
        <h3 className='text-2xl font-bold text-blue-600'>0.00</h3>
      </div>

      {/*กลับหน้าหลัก*/}
      <Link to="/" className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer 
                        hover:bg-gray-500 text-white font-bold text-center'>
        <h3>กลับหน้าหลัก</h3>
      </Link>
    </div>
  )
}
