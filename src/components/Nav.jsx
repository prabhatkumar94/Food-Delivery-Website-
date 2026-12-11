import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearchCircleSharp } from "react-icons/io5";
import { GiShoppingBag } from "react-icons/gi";
import { dataContext } from '../context/userContext';
import { food_items } from '../food';

function Nav() {
    let {
    input,
    setInput,
    cate,
    setCate,
    showCart,
    setShowCart,
    cartCount
} = useContext(dataContext)
    useEffect(()=>{
        let newlist = food_items.filter(
            (item) => item.food_name.toLowerCase().includes(input.toLowerCase()))
        setCate(newlist)
    },[input])
    return (
        <div className='w-full h-[100px] flex items-center p-[10px] justify-between md:p-[25px]' >


            <div className='w-[60px] h-[60px] bg-[white] flex justify-center items-center rounded-[10px] shadow-xl'><MdFastfood className='w-[35px] h-[35px] text-orange-600' /></div>

            <form className='bg-white flex items-center justify-start gap-[20px] p-[11px]  rounded-[10px] w-[55%] shadow-md md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>

                < IoSearchCircleSharp className='w-[35px] h-[35px] text-orange-600' />

                <input className='border-none outline-none list w-[100%] text-[12px] md:w-[100%] md:text-[15px]  ' type="text" placeholder='Search your dish' onChange={(e) => setInput(e.target.value)} value={input} />

            </form>
            
            <div className='w-[60px] h-[60px] bg-[white] flex justify-center items-center rounded-[10px] shadow-xl relative cursor-pointer ' onClick={()=>{
                setShowCart(true)
            }}> 
                <span className='absolute top-0 right-2.5 text-orange-600 font-semibold text-[16px]'>{cartCount}</span>
                <GiShoppingBag className='w-[35px] h-[35px] text-orange-600'  /></div>


        </div>
    )
}

export default Nav
