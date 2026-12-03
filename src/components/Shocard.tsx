import { useRef } from 'react';
import ModalShoe from './ModalShoe';
import { useFavoriteContext } from '../context/FavoriteContext';

export type ShocardProps = {
  id: number;
  name: string;
  type: string;
  size: number;
  color: string;
  price: number;
  image: string;
};

const Shocard = ({ id, name, type, size, color, price, image }: ShocardProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const { addFavorite } = useFavoriteContext();

  return (
    <>
      <div
        className="relative group bg-gray-400 rounded-lg min-w-33 overflow-hidden pb-3 cursor-pointer"
        onClick={() => dialogRef.current?.showModal()}
      >
        <div className="relative">
          <img src={image} className="w-full h-35 object-cover" />
        </div>
        <div className="grid grid-cols-2 whitespace-nowrap">
          <h2 className="col-span-2">{name}</h2>
          <h3>Size: {size}</h3>
          <h3>Type: {type}</h3>
          <h3>Color: {color}</h3>
          <h3>Price: {price}</h3>
        </div>
        <button
          className="absolute top-0 right-2 text-lg text-red-500 opacity-0 group-hover:opacity-100"
          onClick={(e) => {
            e.stopPropagation();
            addFavorite({ id, name, size, type, color, price, image });
          }}
        >
          ❤︎⁠
        </button>
      </div>

      {dialogRef && (
        <ModalShoe
          dialogRef={dialogRef}
          id={id}
          name={name}
          type={type}
          size={size}
          color={color}
          price={price}
          image={image}
        />
      )}
    </>
  );
};

export default Shocard;
