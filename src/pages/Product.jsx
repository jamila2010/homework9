import { GiH2O } from "react-icons/gi";
import { useFetch } from "../hooks/useFetch";
import { useState } from "react";
import ProductList from "../components/ProductList";
import { useContext } from "react";
import { Context } from "../context/Context";

function Product() {
  const {totalPrice, totalAmount}=useContext(Context)
  const { data, pending, error } = useFetch(
    "https://json-api.uz/api/project/products-e/products"
  );

  return (
    <div className="flex flex-col ">
      <div className="flex justify-between px-2 items-center ">
        <div>
        <h2 className="font-bold text-[20px] mb-1 ">Products' list</h2>
      </div>
      <div className="flex gap-2 px-2 items-center ">
        <p className="font-medium text-[18px] mb-1 ">Total price: ${totalPrice}</p>
        <button className="flex items-center text-center py-1 px-2 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-amber-400 mb-3  ">
          Clear
        </button>
      </div>
      </div>
      <div className="flex justify-center flex-wrap gap-6">
        {error && <h2>{error} </h2>}
        {!error && pending && (
          <h2 className="font-bold text-center text-black/60 text-5xl mt-20">
            Loading...
          </h2>
        )}
        {data &&
          !pending &&
          data.data.map((product) => {
            return <ProductList product={product} key={product.id} />;
          })}
      </div>
    </div>
  );
}

export default Product;
