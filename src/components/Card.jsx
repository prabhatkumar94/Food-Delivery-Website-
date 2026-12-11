
import React from 'react'
import { LuLeafyGreen } from "react-icons/lu"
import { GiChickenOven } from "react-icons/gi"

function Card({ name, image, id, price, type, onAddToCart }) {

    return (
        <div className='w-[150px] h-[200px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-orange-300 md:w-[250px] md:h-[310px]'>

            <div className='w-full h-[67%] overflow-hidden rounded-lg'>
                <img src={image} alt={name} className='object-cover w-full h-full' />
            </div>

            <div className='text-m font-semibold text-gray-900 md:text-xl'>
                {name}
            </div>

            <div className='w-full flex justify-between items-center'>

                <div className='text-orange-600 font-semibold text-[13px] md:text-md md:font-bold'>
                    Rs {price}
                </div>

                <div className='flex justify-between gap-2 items-center font-semibold text-orange-600 text-[13px] md:font-bold md:text-md'>

                    {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}

                    <span>{type}</span>

                </div>

            </div>

            <button
                onClick={onAddToCart}
                className='w-full p-2 bg-orange-500 rounded-lg text-white font-semibold text-[13px] cursor-pointer hover:bg-orange-600 transition-all duration-200 md:text-[16px]'
            >
                Add to dish
            </button>

        </div>
    )
}

export default Card
