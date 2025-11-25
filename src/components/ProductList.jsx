import { FaShoppingBag, FaShoppingCart,  } from "react-icons/fa";
import {useContext} from "react"
import {Context} from '../context/Context.jsx'

function ProductList({ product }) {
    const {cart, dispatch, totalAmount}=useContext(Context)
    const isInCart = cart.find((item)=>{
     return   item.id==product.id
    })
  return (
    <div className="shadow w-[300px] p-4 rounded-lg cursor-pointer">
      <img
        src={product.image}
        alt={product.title}
        className="w-auto h-[200px] hover:scale  "
      />
      <h2 className="font-bold text-[18px] mt-3 mb-2  "> {product.title}</h2>
      <div className="font-medium flex justify-between items-center">
        <p className="flex flex-col">
          <span>${product.price} </span>
          <span>Stock:{product.stock} </span>
        </p>
        {!isInCart && (
          <button className="flex items-center text-center py-1 px-2 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-amber-400" onClick={()=>{
            dispatch({type:"ADD_TO_CART", payload:{...product, amount:1}} )
          }} >
            Add to <FaShoppingCart />
          </button>
        )}
        {
            isInCart && (
              <div className="flex items-center text-center gap-3">
                 <button className="flex items-center justify-center text-center w-8 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-amber-400 " onClick={()=>{
                    if(isInCart.amount===1){
                        dispatch({type:"DELETE" , payload: isInCart.id})
                    }else{
                        dispatch({type:'DECREASE', payload:isInCart.id})
                    }
                 }}>
           -
          </button>
          <span>{isInCart.amount} </span>
           <button className="flex items-center justify-center text-center  w-8 border rounded cursor-pointer transition-colors duration-300  hover:text-white hover:bg-amber-400 " onClick={()=>{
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
