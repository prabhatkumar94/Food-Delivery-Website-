
import React, { createContext, useState } from 'react'
import { food_items } from '../food'

export const dataContext = createContext()

function UserContext({ children }) {

  const [cate, setCate] = useState(food_items)
  const [input, setInput] = useState("")
  const [showCart, setShowCart] = useState(false)

  // Store cart items
  const [cart, setCart] = useState([])

  // Add food to cart
  function addToCart(foodItem) {

    const existingItem = cart.find(
      (item) => item.id === foodItem.id
    )

    if (existingItem) {

      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === foodItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )

    } else {

      setCart((prevCart) => [
        ...prevCart,
        { ...foodItem, quantity: 1 }
      ])

    }
  }

  // Increase or decrease quantity
  function updateQuantity(id, change) {

    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    )

  }

  // Total number of food units
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const data = {
    input,
    setInput,
    cate,
    setCate,
    showCart,
    setShowCart,
    cart,
    addToCart,
    updateQuantity,
    cartCount
  }

  return (
    <dataContext.Provider value={data}>
      {children}
    </dataContext.Provider>
  )
}

export default UserContext
