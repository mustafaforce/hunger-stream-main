import { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface CartItem {
  id: string;
  menu_item_id: string;
  name: string;
  price: number;
  quantity: number;
  restaurant_id: string;
  restaurant_name: string;
  image_url?: string;
  special_instructions?: string;
}

interface CartContextType {
  items: CartItem[];
  restaurant_id: string | null;
  restaurant_name: string | null;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [restaurant_id, setRestaurantId] = useState<string | null>(null);
  const [restaurant_name, setRestaurantName] = useState<string | null>(null);
  const { toast } = useToast();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('foodstream_cart');
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart);
        setItems(cartData.items || []);
        setRestaurantId(cartData.restaurant_id || null);
        setRestaurantName(cartData.restaurant_name || null);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    const cartData = {
      items,
      restaurant_id,
      restaurant_name
    };
    localStorage.setItem('foodstream_cart', JSON.stringify(cartData));
  }, [items, restaurant_id, restaurant_name]);

  const addItem = (newItem: Omit<CartItem, 'id'>) => {
    // Check if adding from different restaurant
    if (restaurant_id && restaurant_id !== newItem.restaurant_id) {
      toast({
        title: "Different Restaurant",
        description: "You can only order from one restaurant at a time. Clear your cart to order from a different restaurant.",
        variant: "destructive"
      });
      return;
    }

    // Set restaurant info if first item
    if (!restaurant_id) {
      setRestaurantId(newItem.restaurant_id);
      setRestaurantName(newItem.restaurant_name);
    }

    // Check if item already exists
    const existingItemIndex = items.findIndex(
      item => item.menu_item_id === newItem.menu_item_id && 
               item.special_instructions === newItem.special_instructions
    );

    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      const updatedItems = [...items];
      updatedItems[existingItemIndex].quantity += newItem.quantity;
      setItems(updatedItems);
    } else {
      // Add new item
      const cartItem: CartItem = {
        ...newItem,
        id: `${newItem.menu_item_id}_${Date.now()}_${Math.random()}`
      };
      setItems(prev => [...prev, cartItem]);
    }

    toast({
      title: "Added to Cart",
      description: `${newItem.name} added to your cart`
    });
  };

  const removeItem = (id: string) => {
    setItems(prev => {
      const newItems = prev.filter(item => item.id !== id);
      
      // Clear restaurant info if cart is empty
      if (newItems.length === 0) {
        setRestaurantId(null);
        setRestaurantName(null);
      }
      
      return newItems;
    });

    toast({
      title: "Removed from Cart",
      description: "Item removed from your cart"
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }

    setItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setRestaurantId(null);
    setRestaurantName(null);
    toast({
      title: "Cart Cleared",
      description: "All items removed from cart"
    });
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      restaurant_id,
      restaurant_name,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}