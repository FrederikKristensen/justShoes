import type { RefObject } from 'react';
import type { ShocardProps } from './Shocard';
import { useBasketContext } from '../context/BasketContext';

type ModalShoeProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
};

const ModalShoe = ({
  id,
  name,
  size,
  color,
  type,
  price,
  dialogRef,
  image,
}: ShocardProps & ModalShoeProps) => {
  const handleClosing = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) {
      e.currentTarget.close();
    }
  };

  const { addToBasket } = useBasketContext();

  return (
    <>
      <dialog
        className="m-auto lg:w-6/12 md:w-9/12 p-3 md:p-5 rounded-sm"
        ref={dialogRef}
        onClick={handleClosing}
      >
        <button
          className="absolute items-center justify-center h-8 m-1 font-bold bg-gray-400 aspect-square rounded-full right-5"
          onClick={() => dialogRef.current?.close()}
        >
          X
        </button>
        <img
          src={image}
          className="w-full 2xl:h-140 lg:h-110 md:h-110 h-100 object-cover rounded-lg"
        />
        <div className="grid grid-cols-2 gap-1">
          <h1 className="col-span-2 justify-self-center pt-1">{name}</h1>
          <h3>Size: {size}</h3>
          <h3>Type: {type}</h3>
          <h3>Color: {color}</h3>
          <h3>Price: {price}</h3>
        </div>
        <button
          onClick={() => addToBasket({ id, name, size, type, color, price, image })}
          className="w-full text-center border-2 rounded-sm m-1 mt-3 cursor-pointer 2xl:h-15 md:h-10 font-semibold"
        >
          <h2>Add to cart</h2>
        </button>
      </dialog>
    </>
  );
};

export default ModalShoe;
