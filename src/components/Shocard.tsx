import { useRef } from 'react';
import ModalShoe from './ModalShoe';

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

  return (
    <>
      <button onClick={() => dialogRef.current?.showModal()} className="cursor-pointer">
        <div className="relative bg-gray-400 rounded-lg min-w-33 overflow-hidden pb-3">
          <div className="relative">
            <img src={image} className="w-full h-30 2xl:h-40 object-cover" />
          </div>
          <div className="grid grid-cols-2 whitespace-nowrap">
            <h2 className="col-span-2">{name}</h2>
            <h3>Size: {size}</h3>
            <h3>Type: {type}</h3>
            <h3>Color: {color}</h3>
            <h3>Price: {price}</h3>
          </div>
        </div>
      </button>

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
