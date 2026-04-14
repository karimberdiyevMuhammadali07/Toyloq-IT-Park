import React from 'react'
import AddIcon from '@mui/icons-material/Add'
import './App.css'
import { ImWindows } from "react-icons/im";
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import { FaPaintBrush } from "react-icons/fa";
import { BsTranslate } from "react-icons/bs";
import { CiCirclePlus } from "react-icons/ci";
const App = () => {
  return (
    <div >
      <div  className="regesterandtalk flex ">

         <div className="regestr bg-black w-80  h-screen p-10 grid">
<img src="https://www.belloflostsouls.net/wp-content/uploads/2018/09/bl-contest-horz.jpg" alt="" className="logo w-50  rounded-2xl  h-20 mb-20" />
<button className="plus flex pt-5 pl-2 gap-2  text-white   w-50 rounded-2xl h-15  -mt-55 font-bold bg-purple-600"> <div className="iconss  font-bold  text-2xl-mt-1">
<CiCirclePlus className=' font-bold ml-2 text-2xl' />

      </div>  Новая сказка</button>
<h6 className=' text-3xl font-bold -mt-75 text-gray-700'>История</h6>
<h1 className=' font-semibold text-2xl -mt-100.5 -ml-8  text-white'>|       Yangi ertak</h1>
         </div>
         <div className="talk z-0 grid back w-400  bg-cover bg-center   bg-no-repeat bg-[url(https://i.pinimg.com/1200x/87/7c/57/877c579eb13310580b860c9de982fb8b.jpg)]">
<div className="hd  backdrop-blur-md w-400 h-40  rounded-4xl  border-b-gray-600 border-1 ">
  <header className='   flex z-10 -50 w-400 h-30.5 justify-between px-20'>
  <button className=' text-3xl font-bold    font-serif'>Yangi ertak</button>
  <button className=' text-gray-950 bg-gray-300 flex gap-4 font-bold pt-2 pl-10  w-30 h-10 rounded-2xl mt-10'>RU <BsTranslate className='  my-1' /></button>
  <button className='  text-gray-950 bg-gray-300  w-30 h-10 rounded-2xl pl-3
   mt-10'>Рисовать <FaPaintBrush className='  -mt-5' /></button>
</header>
<div className="pa  backdrop-blur-xs ">
 <div className="logooo fgh    text-white  backdrop-blur-xs  rounded-4xl w-70 pl-6 border-amber-600 border-2 h-auto ml-170 mt-80 ">
  < ImWindows />
  </div> 
</div>
</div>
<div className="">


</div>
         </div>
      </div>
   
    </div>
  )
}

export default App
