import './App.css';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router';
import Home from './pages/Home';
import Basket from './pages/Basket';
import { BasketContext } from './context/BasketContext';
import { useState } from 'react';
import type { ShoesType } from './Shoes';
import Profile from './pages/Profile';
import { FavoriteContext } from './context/FavoriteContext';

function App() {
  // Our basket variable, add and remove from basket
  const [basket, setBasket] = useState<ShoesType[]>([]);

  const addToBasket = (item: ShoesType) => {
    setBasket((prev) => [...prev, item]);
  };

  const removeItem = (item: ShoesType) => {
    setBasket(basket.filter((prev) => prev.id != item.id));
  };

  // Our favorite variable, add and remove from favorites
  const [favorites, setFavorite] = useState<ShoesType[]>([]);

  const addFavorite = (item: ShoesType) => {
    setFavorite((prev) => [...prev, item]);
  };

  const removeFavorite = (item: ShoesType) => {
    setFavorite(favorites.filter((prev) => prev.id != item.id));
  };

  return (
    <>
      <BasketContext.Provider value={{ basket, addToBasket, removeItem }}>
        <FavoriteContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/basket" element={<Basket />} />
          </Routes>
        </FavoriteContext.Provider>
      </BasketContext.Provider>
    </>
  );
}

export default App;
