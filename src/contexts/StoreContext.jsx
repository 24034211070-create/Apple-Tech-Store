import { createContext } from 'react';

export const CartContext = createContext({
    cart: [],
    addToCart: () => { },
    removeFromCart: () => { },
    clearCart: () => { },
    count: 0,
});

export const SearchContext = createContext({
    searchQuery: '',
    setSearchQuery: () => { },
});
