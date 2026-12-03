import { createContext, useContext } from 'react';
import type { ShoesType } from '../Shoes';

type FavoriteContextType = {
  favorites: ShoesType[];
  addFavorite: (item: ShoesType) => void;
  removeFavorite: (item: ShoesType) => void;
};

export const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined);

export function useFavoriteContext() {
  const favorites = useContext(FavoriteContext);

  if (favorites === undefined) {
    throw new Error('useFavoriteContext needs a FavortieContext');
  }

  return favorites;
}
