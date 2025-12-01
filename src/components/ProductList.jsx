import { FaShoppingBag, FaShoppingCart,  } from "react-icons/fa";
import { useGlobalContext } from "../hooks/useGlobalContext.jsx";
// import type { Variants } from "motion/react"
// #90CAF9
function ProductList({ product }) {
    const {cart, dispatch, totalAmount}=useGlobalContext()
    const isInCart = cart.find((item)=>{
     return   item.id==product.id
    })
  return (
    <div className="shadow lg:w-[260px] md:w-[170px] sm:w-[160px] lg:p-4 md:p-3 sm:p-2 lg:rounded-lg md:rounded-md sm:rounded-sm cursor-pointer">
      <img
        src={product.image}
        alt={product.title}
        className="w-auto lg:h-[200px] md:h-[150px] hover:scale sm:h-[120px]  "
      />
      <h2 className="lg:font-medium md:font-medium sm:font-medium sm:text-[17px] lg:text-[18px] md:text-[17px] mt-3 mb-2  "> {product.title}</h2>
      <div className="lg:font-medium md:font-mono sm:font-mono flex justify-between items-center">
        <p className="flex flex-col">
          <span>${product.price} </span>
          <span>Stock:{product.stock} </span>
        </p>
        {!isInCart && (
          <button className="flex items-center text-center py-1 px-2 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-blue-200 " onClick={()=>{
            dispatch({type:"ADD_TO_CART", payload:{...product, amount:1}} )
          }} >
            Add to <FaShoppingCart />
          </button>
        )}
        {
            isInCart && (
              <div className="flex items-center text-center gap-3">
                 <button className="flex items-center justify-center text-center lg:w-8 md:w-6 md:h-6 sm:w-5 sm:h-5 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-blue-200" onClick={()=>{
                    if(isInCart.amount===1){
                        dispatch({type:"DELETE" , payload: isInCart.id})
                    }else{
                        dispatch({type:'DECREASE', payload:isInCart.id})
                    }
                 }}>
           -
          </button>
          <span>{isInCart.amount} </span>
           <button className="flex items-center justify-center text-center md:w-6 md:h-6 lg:w-8 sm:w-5 sm:h-5 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-blue-200 " onClick={()=>{
            dispatch({type:"INCREASE", payload:isInCart.id})
           }}>
            +
          </button>
              </div>
            )
        }
      </div>
    </div>
  );
}

export default ProductList;

// flex-col gap-2
