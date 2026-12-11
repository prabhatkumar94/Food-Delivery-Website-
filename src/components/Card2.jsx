
import React from 'react'

function Card2({ item, onIncrease, onDecrease }) {

    return (
        <div className='w-full p-3 flex gap-4 items-center border-b border-gray-200'>

            <div className='w-[80px] h-[80px] overflow-hidden rounded-lg shrink-0'>
                <img
                    src={item.food_image}
                    alt={item.food_name}
                    className='w-full h-full object-cover'
                />
            </div>

            <div className='flex-1 flex flex-col gap-2'>

                <div className='font-semibold text-gray-800'>
                    {item.food_name}
                </div>

                <div className='text-orange-600 font-semibold'>
                    Rs {item.price}
                </div>

                <div className='flex items-center gap-3'>

                    <button
                        onClick={onDecrease}
                        className='w-7 h-7 bg-gray-200 rounded hover:bg-orange-200'
                    >
                        -
                    </button>

                    <span className='font-semibold'>
                        {item.quantity}
                    </span>

                    <button
                        onClick={onIncrease}
                        className='w-7 h-7 bg-gray-200 rounded hover:bg-orange-200'
                    >
                        +
                    </button>

                </div>

            </div>

            <div className='font-semibold text-gray-800'>
                Rs {item.price * item.quantity}
            </div>

        </div>
    )
}

export default Card2
