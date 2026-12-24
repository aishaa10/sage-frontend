import { useEffect, useState } from 'react';
import { WishlistContext } from './use-wishlist';

const STORAGE_KEY = 'sage_wishlist_courses';

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [wishlistItems]);

  const isWishlisted = (courseId) =>
    wishlistItems.some((item) => item.id === courseId || item.slug === courseId);

  const toggleWishlist = (course) => {
    if (!course) return;
    const key = course.id || course.slug;

    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === key || item.slug === key);
      if (exists) {
        return prev.filter((item) => item.id !== key && item.slug !== key);
      }
      return [...prev, course];
    });
  };

  const clearWishlist = () => setWishlistItems([]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}