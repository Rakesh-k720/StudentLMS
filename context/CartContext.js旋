import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [ownedCourses, setOwnedCourses] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedOwned = localStorage.getItem('ownedCourses');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOwned) setOwnedCourses(JSON.parse(savedOwned));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ownedCourses', JSON.stringify(ownedCourses));
  }, [ownedCourses]);

  const addToCart = (course) => {
    if (!cart.find((item) => item.id === course.id) && !ownedCourses.includes(course.id)) {
      setCart([...cart, course]);
    }
  };

  const removeFromCart = (courseId) => {
    setCart(cart.filter((item) => item.id !== courseId));
  };

  const purchaseCourses = () => {
    const newOwnedIds = cart.map((item) => item.id);
    setOwnedCourses([...ownedCourses, ...newOwnedIds]);
    setCart([]);
  };

  const isCourseOwned = (courseId) => ownedCourses.includes(courseId);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, purchaseCourses, isCourseOwned, ownedCourses }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
