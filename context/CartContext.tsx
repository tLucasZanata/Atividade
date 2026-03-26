import React, {
    createContext,
    useState,
    useContext,
    useCallback,
    useMemo,
  } from 'react';
  
  type Produto = {
    id: string;
    nome: string;
    preco: number;
  };
  
  type CartContextType = {
    cart: Produto[];
    addToCart: (produto: Produto) => void;
    total: number;
    clearCart: () => void;
  };
  
  const CartContext = createContext<CartContextType>({} as CartContextType);
  
  export const CartProvider = ({ children }: any) => {
    const [cart, setCart] = useState<Produto[]>([]);
  
    // useCallback
    const addToCart = useCallback((produto: Produto) => {
      setCart((prev) => [...prev, produto]);
    }, []);
  
    // limpar carrinho
    const clearCart = useCallback(() => {
      setCart([]);
    }, []);
  
    // useMemo
    const total = useMemo(() => {
      return cart.reduce((sum, item) => sum + item.preco, 0);
    }, [cart]);
  
    return (
      <CartContext.Provider value={{ cart, addToCart, total, clearCart }}>
        {children}
      </CartContext.Provider>
    );
  };
  
  export const useCart = () => useContext(CartContext);