import React from 'react'
import car from './../assets/car.png'
import { Link } from 'react-router-dom'

export default function Car() {
  return (
    <div className='w-3/5 mx-auto mt-20 flex flex-col items-center 
    shadow-lg rounded-lg p-10'>
      {/*ส่วนหัว */}
      <h1 className='text-2xl font-bold'>Car Installment Calculator</h1>
      <h3 className='text-gray-500'>คำนวนCar Installment</h3>
      <img src={car} alt="car" className='w-20 mt-5' />

      {/*Input */}
      <div className='w-full mt-5'>
        <h3 className=''>ชื่อผู้คำนวน</h3>
        <input type="number"
          className='w-full border border-gray-400 rounded p-2 mb-3' />
        <h3 className=''>ราคารถ (บาท) </h3>
        <input type="number"
          className='w-full border border-gray-400 rounded p-2 mb-3' />
        <h3 className=''>ดอกเบี้ยต่อปี (%) </h3>
        <input type="number"
          className='w-full border border-gray-400 rounded p-2 mb-3' />
        <h3 className=''>เงินดาวน์ (%) </h3>
        <div className='flex gap-3'>
          <input type="radio" name="gender" value="ชาย" checked />
          <h3>15%</h3>
          <input type="radio" name="gender" value="ชาย" checked />
          <h3>20%</h3>
          <input type="radio" name="gender" value="หญิง" />
          <h3>25%</h3>
          <input type="radio" name="gender" value="ชาย" checked />
          <h3>30%</h3>
          <input type="radio" name="gender" value="ชาย" checked />
          <h3>35%</h3>
        </div>
        <div className='mt-3'>
          <h3>จำนวนเดือนที่ผ่อน</h3>
          <select className='w-full border border-gray-400 rounded p-2 mb-3'>
            <option value="24"selected>24 เดือน</option>
            <option value="36">36 เดือน</option>
            <option value="48">48 เดือน</option>
            <option value="60">60 เดือน</option>
            <option value="72">72 เดือน</option>
            <option value="84">84 เดือน</option>
          </select>
        </div>
      </div>

      {/*คำนวน */}
      <div className='flex w-full mt-5 gap-3'>
        <button className='w-full bg-blue-600  p-3 rounded cursor-pointer 
                        hover:bg-blue-800 text-white font-bold'>
          <h3>คำนวน</h3>
        </button>
        <button className='w-full bg-gray-300 p-3 rounded cursor-pointer 
                        hover:bg-gray-500 text-white font-bold'>
          <h3 className='text-black/60'>ล้างข้อมูล</h3>
        </button>
      </div>

      {/*ผลการคำนวน */}
      <div className='flex mt-5 gap-2 items-center'>
        <h3 className='text-black font-bold text-l'>ผ่อนชำระต่อเดือน</h3>
        <h3 className='text-l font-bold text-black'>0.00 บาท</h3>
      </div>

      {/*กลับหน้าหลัก*/}
      <Link to="/" className='w-full bg-gray-300 mt-3 p-3 rounded cursor-pointer 
                        hover:bg-gray-500 text-white font-bold text-center'>
        <h3 className='text-black/60'>กลับหน้าหลัก</h3>
      </Link>
    </div>
  )
}
