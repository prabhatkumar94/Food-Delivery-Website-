
import React, { useContext } from 'react'

import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import Card2 from '../components/Card2'

import { food_items } from '../food'
import { dataContext } from '../context/UserContext'

import { RxCross2 } from "react-icons/rx"

function Home() {

    const {
        cate,
        setCate,
        input,
        showCart,
        setShowCart,
        cart,
        addToCart,
        updateQuantity
    } = useContext(dataContext)

    // Filter food by category
    function filter(category) {

        if (category === "All") {
            setCate(food_items)
        }
        else {
            const newList = food_items.filter(
                (item) => item.food_category === category
            )

            setCate(newList)
        }
    }

    // Calculate total cart price
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    return (

        <div className='bg-slate-200 w-full min-h-screen'>

            <Nav />

            {/* Food Categories */}

            {!input && (

                <div className='flex flex-wrap justify-center gap-6 w-full'>

                    {Categories.map((item) => (

                        <div
                            key={item.name}
                            className='w-[120px] h-[120px] bg-white flex items-center flex-col-reverse justify-center gap-3 font-semibold text-[17px] text-gray-800 rounded-xl shadow-md hover:bg-orange-200 cursor-pointer transition-all duration-200'

                            onClick={() => filter(item.name)}
                        >
                            {item.name}
                            {item.icon}

                        </div>

                    ))}

                </div>

            )}

            {/* Food Cards */}

            <div className='w-full flex flex-wrap gap-5 p-5 justify-center items-center pt-8 pb-8'>

                {cate.map((item) => (

                    <Card
                        key={item.id}
                        name={item.food_name}
                        image={item.food_image}
                        price={item.price}
                        id={item.id}
                        type={item.food_type}
                        onAddToCart={() => addToCart(item)}
                    />

                ))}

            </div>

            {/* Cart Sidebar */}

            <div
                className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 z-50 flex flex-col ${
                    showCart ? "translate-x-0" : "translate-x-full"
                }`}
            >

                {/* Cart Header */}

                <header className='w-full flex justify-between items-center mb-5'>

                    <span className='text-orange-600 text-[20px] font-semibold'>
                        Order Items ({cart.length})
                    </span>

                    <RxCross2
                        className='text-orange-600 text-[22px] font-bold cursor-pointer hover:text-gray-700'
                        onClick={() => setShowCart(false)}
                    />

                </header>

                {/* Cart Items */}

                <div className='flex-1 overflow-y-auto'>

                    {cart.length === 0 ? (

                        <div className='text-center text-gray-500 mt-10'>
                            Your cart is empty. Add some food!
                        </div>

                    ) : (

                        cart.map((item) => (

                            <Card2
                                key={item.id}
                                item={item}
                                onIncrease={() => updateQuantity(item.id, 1)}
                                onDecrease={() => updateQuantity(item.id, -1)}
                            />

                        ))

                    )}

                </div>

                {/* Cart Total */}

                <div className='border-t border-gray-200 pt-4 mt-4'>

                    <div className='flex justify-between items-center text-lg font-semibold'>

                        <span>Total Amount</span>

                        <span className='text-orange-600'>
                            Rs {totalPrice}
                        </span>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Home
