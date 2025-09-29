import { ItemCounter } from './shopping-cart/ItemCounter';

interface ItermInCart {
  productName: string;
  quantity: number;
}

const itemsInCart: ItermInCart[] = [
  { productName: 'Camiseta', quantity: 10 },
  { productName: 'Pantalón', quantity: 5 },
  { productName: 'Zapatos', quantity: 2 },
];

export function FirstStepsApp() {
  return (
    <>
      <div style={{ padding: 20 }}>
        <h1>Carrito de compra</h1>
        {itemsInCart.map((item) => (
          <ItemCounter
            key={item.productName}
            name={item.productName}
            quantity={item.quantity}
          />
        ))}
        {/* <ItemCounter name="Camiseta" quantity={10} /> */}
      </div>
    </>
  );
}
