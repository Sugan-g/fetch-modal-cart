import React, { useEffect, useState } from 'react';
import CartModal from './components/CartModal';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import './App.css'


function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  useEffect(() => {
    let fakeStore = async () => {
      try {
        let response = await fetch('https://fakestoreapi.com/products');
        let data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching carts:', error);
      }
    };
    fakeStore();
  }, []);

  // Add to cart function
  const addToCart = (product) => {
    const addedProduct = cart.find((item) => item.id === product.id);
    if (addedProduct) {
      alert('Already item Added');
      return;
    }
    setCart([...cart, product]);

  }

  return (
    <div className="p-4 mt-10 mx-auto max-w-7xl">
      <Navbar cartCount={cart.length} onCartClick={() => setModalOpen(true)} />
      <ProductList products={products} addToCart={addToCart} />
      <CartModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        cart={cart}
        removeFromCart={
          (id) => setCart(cart.filter((item) => item.id !== id))
        } />

    </div>
  )
}

export default App
