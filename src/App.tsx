import { useEffect } from 'react';
import { AppShell} from '@mantine/core';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { fetchProducts } from './store/slices/productsSlice';
import { addToCart, updateQuantity, toggleCart } from './store/slices/cartSlice';
import { Product } from './types';
import Header from './components/Header/Header';
import ProductGrid from './components/ProductGrid/ProductGrid';

function App() {
  const dispatch = useAppDispatch();
  const { items: products, loading, error } = useAppSelector(state => state.products);
  const { items: cartItems, isOpen: isCartOpen } = useAppSelector(state => state.cart);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);


  const handleAddToCart = (product: Product, quantity: number) => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleCartToggle = () => {
    dispatch(toggleCart());
  };

  return (
    <AppShell
      header={{ height: 59 }}
      padding={0}
    >
      <AppShell.Header>
        <Header 
          onUpdateQuantity={handleUpdateQuantity}
          onCartToggle={handleCartToggle}
        />
      </AppShell.Header>

      <AppShell.Main 
      style={{
        backgroundColor: '#F7F7F7'
      }}
      >
      <ProductGrid 
        onAddToCart={handleAddToCart} 
      />
      </AppShell.Main>
    </AppShell>
  );
}

export default App;