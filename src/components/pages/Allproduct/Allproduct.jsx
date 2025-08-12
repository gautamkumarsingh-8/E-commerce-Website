import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegStar } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Redux/Slice";
import { Link } from "react-router-dom";

const Allproduct = () => {
  const [allcategory, setAllcategory] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectProduct, setSelectProduct] = useState("smartphones");

  const dispatch = useDispatch();
  const cartCount = useSelector((state) =>
    state.cart.cartItems.reduce((total, item) => total + item.quantity, 0)
  );

  useEffect(() => {
    axios("https://dummyjson.com/products/category-list")
      .then((res) => setAllcategory(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (selectProduct) {
      axios(`https://dummyjson.com/products/category/${selectProduct}`)
        .then((res) => setProducts(res.data.products))
        .catch((err) => console.log(err));
    }
  }, [selectProduct]);

  return (
    <section className="sm:px-20 px-4 pb-4 mt-10">
      <div className=" text-center">
        <h1 className="sm:text-6xl text-3xl font-bold pt-2 pb-5 text-zinc-800">
          All Products
        </h1>
      </div>

      {/* Category Dropdown */}
      <div className="text-center max-w-[1240px] mx-auto mt-5">
        <select
          value={selectProduct}
          className="bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 text-white font-medium px-3 py-2 rounded-xl"
          onChange={(e) => setSelectProduct(e.target.value)}
        >
          {allcategory.map((category, index) => (
            <option key={index} value={category} className="bg-white text-black">
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Products Section */}
      <div className="max-w-[1240px] mx-auto grid sm:grid-cols-3 grid-cols-1 mt-10 gap-10">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-2xl overflow-hidden"
          >
            <img
              src={item.images[0]}
              className="w-full h-auto object-cover"
              alt={item.title}
            />
            <div className="p-4">
              <p className="text-lg font-semibold text-gray-800 truncate">
                {item.title}
              </p>
              <p className="text-pink-600 font-bold mt-1">₹{item.price}</p>
            </div>
            <div className="flex justify-between items-center px-4 pb-4">
              <div className="flex items-center">
                <FaStar className="text-yellow-400" />
                <FaStar className="text-yellow-400" />
                <FaStar className="text-yellow-400" />
                <FaRegStar />
                <FaRegStar />
                <span className="text-gray-700 text-sm ml-2">
                  {item.rating}
                </span>
              </div>
              <button
                onClick={() => dispatch(addToCart(item))}
                className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600"
              >
               <Link> Add to Cart</Link>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Allproduct;



