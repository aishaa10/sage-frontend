import { useState } from 'react';
import { ALL_COURSES } from '../data/courses';
import { CartContext } from './use-cart';

function parseCoursePrice(course) {
  if (!course || course.isFree) return 0;

  if (
    typeof course.numericPrice === 'number' &&
    !Number.isNaN(course.numericPrice)
  ) {
    return course.numericPrice;
  }

  if (typeof course.price === 'number' && !Number.isNaN(course.price)) {
    return course.price;
  }

  if (typeof course.price === 'string') {
    const cleaned = Number(course.price.replace(/[^0-9.]/g, ''));
    return Number.isNaN(cleaned) ? 0 : cleaned;
  }

  return 0;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (course) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.id === course.id)) return prev;
      return [
        ...prev,
        {
          ...course,
          numericPrice: parseCoursePrice(course),
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const coursePriceTotal = cartItems.reduce(
    (sum, item) => sum + parseCoursePrice(item),
    0
  );

  return (
    <CartContext.Provider
      value={{
        courses: ALL_COURSES,
        cartItems,
        addToCart,
        removeFromCart,
        isInCart,
        coursePriceTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}