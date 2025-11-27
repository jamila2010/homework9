import { useContext } from "react";
import { Context } from "../context/Context";
import { FaTrash,FaShoppingBag, FaArrowLeft } from "react-icons/fa";
import { NavLink } from "react-router-dom";

function CartPage() {
  const { totalAmount, totalPrice, cart, dispatch } = useContext(Context);
  return (
    <div className="container mx-auto px-10 py-5 flex flex-col gap-5  justify-center ">
      {!cart.length ? (
        <div className="flex flex-col gap-2 items-center justify-center">
        <h2 className="font-bold text-2xl text-center cursor-pointer ">
          Here will be the products you want to buy.{" "}
        </h2>
        <button className="flex gap-1 items-center text-center border rounded px-2 py-1 cursor-pointer hover:bg-amber-200/75">
        <NavLink to={"/product"} className="flex gap-1 items-center text-center" >   <FaArrowLeft/> Go shopping <FaShoppingBag/></NavLink>
        </button>
        </div>
      ) : cart.length == 1 ? (
        <h2 className="font-bold text-2xl text-center cursor-pointer ">
          The product you want to buy:
        </h2>
      ) : (
        <h2 className="font-bold text-2xl text-center cursor-pointer ">
          {" "}
          The products you want to buy:
        </h2>
      )}

      {cart &&
        cart.map((item) => {
          return (
            <div className="border p-5 rounded-2xl flex justify-between  ">
              <div className="flex gap-5 items-center">
                <img src={item.image} alt={item.title} width={100} />
                <h3 className=" cursor-pointer flex flex-col ">
                  <span className="font-medium text-[20px]">{item.title}</span>
                  <span className="font-semibold italic">
                    Stock:{item.stock}
                  </span>
                </h3>
              </div>
              <div className="flex items-center text-center gap-3">
                <button
                  className="flex items-center justify-center text-center w-8 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-amber-400 "
                  onClick={() => {
                    if (item.amount === 1) {
                      dispatch({ type: "DELETE", payload: item.id });
                    } else {
                      dispatch({ type: "DECREASE", payload: item.id });
                    }
                  }}
                >
                  -
                </button>
                <span>{item.amount} </span>
                <button
                  className="flex items-center justify-center text-center  w-8 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-amber-400 "
                  onClick={() => {
                    dispatch({ type: "INCREASE", payload: item.id });
                  }}
                >
                  +
                </button>
                <button
                  onClick={() => {
                    dispatch({ type: "DELETE", payload: item.id });
                  }}
                  className="text-xl cursor-pointer hover:text-red-600 active:scale-75"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          );
        })}
    </div>
  );
}

export default CartPage;
