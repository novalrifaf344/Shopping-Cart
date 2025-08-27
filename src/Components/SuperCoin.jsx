import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import './SuperCoin.css';

function SuperCoin() {
  const [superCoins, setSuperCoins] = useState(0);

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Total amount = Σ price * quantity
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Award coins based on total amount
  useEffect(() => {
    if (totalAmount >= 100 && totalAmount < 200) setSuperCoins(10);
    else if (totalAmount >= 200 && totalAmount < 300) setSuperCoins(20);
    else if (totalAmount >= 300) setSuperCoins(30);
    else setSuperCoins(0);
  }, [totalAmount]);

  return (
    <div className="super-coins">
      <h2 className="super-coins-title">Super Coins</h2>
      <p className="super-coins-info">
        You will earn {superCoins} super coins with this purchase.
      </p>
    </div>
  );
}

export default SuperCoin;
