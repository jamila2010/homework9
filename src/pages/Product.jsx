import { useFetch } from "../hooks/useFetch";
import ProductList from "../components/ProductList";
import { useGlobalContext } from "../hooks/useGlobalContext";

function Product() {
  const { totalPrice, dispatch } = useGlobalContext();
  const { data, pending, error } = useFetch(
    "https://json-api.uz/api/project/products-e/products"
  );

  return (
    <div className="flex flex-col  max-w-10xl">
      <div className="flex justify-between lg:px-2 md:px-1 items-center ">
        <div>
          <h2 className="font-bold lg:text-[20px] mb-1 cursive ">Products' list</h2>
        </div>
        <div className="flex gap-2 px-2  items-center ">
          <p className="font-medium text-[18px] mb-1 ">
            Total price: ${totalPrice}
          </p>
          <button
            onClick={() => dispatch({ type: "CLEAR" })}
            className="flex items-center text-center lg:py-1 lg:px-2 md:py-0.5 md:px-1 border rounded cursor-pointer transition-colors duration-300   hover:text-white hover:bg-blue-200 "
          >
            Clear
          </button>
        </div>
      </div>
      <div className="flex justify-center  mt-10 flex-wrap lg:gap-6 md:gap-2 sm:gap-2  ">
        {error && <h2>{error} </h2>}
        {!error && pending && (
          
          <div className="flex lg:gap-4 md:gap-2 items-center justify-center text-center cursive">
            <h2 className="font-bold text-center text-black/60 lg:text-5xl md:text-3xl lg:mt-30 md:mt-30">
            Loading
          </h2>
 <div class="flex gap-2 mt-34">
  <span class="size-3 animate-bounce rounded-full bg-black/60"></span>
  <span class="size-3 animate-bounce rounded-full bg-black/60 [animation-delay:0.2s]"></span>
  <span class="size-3 animate-bounce rounded-full bg-black/60 [animation-delay:0.4s]"></span>
</div>
</div>
        )}
        {data &&
          !pending &&
          data.data.map((product) => {
            return <ProductList product={product} key={product.id}  />;
          })}
      </div>
    </div>
  );
}

export default Product;
