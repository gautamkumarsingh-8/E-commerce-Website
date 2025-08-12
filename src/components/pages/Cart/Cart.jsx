import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../Redux/Slice";
import All from "../../../assets/All.png";
import { Link } from "react-router-dom";
const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  // Total price calculate
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className=" max-w-[1240px] px-20 p-6  mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cartItems.length === 0 ? (
        <img src={All} className="object-cover"/>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border p-4 rounded shadow-sm"
              >
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p className="font-bold">
                    Subtotal: ₹{item.price * item.quantity}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                   <Link href=""> Remove</Link>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total Price */}
          <div className="mt-6 border-t pt-4 flex justify-between items-center">
            <h2 className="text-lg font-bold">Total Price:</h2>
            <span className="text-xl font-bold text-pink-600">
              ₹{totalPrice}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;


