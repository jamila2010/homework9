import { createContext, useEffect, useReducer } from "react";

export const Context = createContext();

const InitialState = () => {
  return localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : {
        cart: [],
        totalPrice: 0,
        totalAmount: 0,
      };
};
const changeState = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cart: [...state.cart, payload],
      };

    case "DELETE":
      return {
        ...state,
        cart: state.cart.filter((item) => {
          return item.id !== payload;
        }),
      };
    case "INCREASE":
      return {
        ...state,
        cart: state.cart.map((item) => {
          if (item.id == payload) {
            return {
              ...item,
              amount: item.amount + 1,
            };
          } else {
            return item;
          }
        }),
      };

    case "DECREASE":
      return {
        ...state,
        cart: state.cart.map((item) => {
          if (item.id == payload) {
            return {
              ...item,
              amount: item.amount - 1,
            };
          } else {
            return item;
          }
        }),
      };
    case "TOTAL_PRODUCT_INFO":
      const { totalPrice, totalAmount } = state.cart.reduce(
        (acc, curVal) => {
          const { price, amount } = curVal;
          const totalPriceCalc = price * amount;
          acc.totalPrice += totalPriceCalc;
          acc.totalAmount += amount;
          return acc;
        },
        { totalPrice: 0, totalAmount: 0 }
      );
      return { ...state, totalPrice, totalAmount };
    case "CLEAR":
      return {
        cart: [],
        totalPrice: 0,
        totalAmount: 0,
      };
    default:
      return state;
  }
};

export const ContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(changeState, InitialState());
  useEffect(() => {
    dispatch({ type: "TOTAL_PRODUCT_INFO" });
    localStorage.setItem("cart", JSON.stringify(state));
  }, [state.cart]);
  return (
    <Context.Provider value={{ ...state, dispatch }}>
      {children}
    </Context.Provider>
  );
};
