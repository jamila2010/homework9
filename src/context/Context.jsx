import { createContext, useReducer} from "react"

export const Context= createContext()

const InitialState={
    cart:[],
    totalPrice:0,
    totalAmount:0,
}
const changeState=(state, action)=>{
const {type, payload}=action

switch (type){
    case "ADD_TO_CART":
        return{
            ...state,
            cart: [...state.cart, payload],
        }

case "DELETE":
    return{
        ...state,
        cart: state.cart.filter((item)=>{
           return item.id!==payload
        })
    }
    case "INCREASE":
        return{
            ...state,
            cart:state.cart.map((item)=>{
             if(item.id==payload){
                return {
                    ...item,
                    amount: item.amount+1
                }
             }else{
                return item
             }
            })
        }
        case "DECREASE":
            return{
                ...state,
                cart: state.cart.map((item)=>{
                    if(item.id==payload){
                        return{
                            ...item,
                            amount: item.amount-1
                        }
                    }else{
                        return item
                    }
                })
            }
            case "TOTAL_PRODUCT_INFO":
              const {}= state.cart.reduce((acc, curVal)=>{
                return acc
              }, {totalPrice, totalAmount})
    default :
    return state
}
}

export const ContextProvider =({children})=>{

    const [state, dispatch]=useReducer(changeState, InitialState)

return(
    <Context.Provider value={{...state, dispatch}} >
        {children}
    </Context.Provider>
)
}
