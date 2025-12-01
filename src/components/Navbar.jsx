import { FaShoppingCart } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../context/Context";

function Navbar() {
  const {totalAmount}=useContext(Context)
  return (
    <header className="flex items-center justify-around lg:px-10 py-1 md:px-8 container mx-auto sticky top-0 z-10 bg-white ">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cedarville+Cursive&display=swap"
      rel="stylesheet"
    />
      <div className="flex items-center text-center ">
        <Link to={"/"} className="flex gap-1 items-center" >
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmI_CoUIsPe6X6BLHh18CAow1Zsik74OwieQ&s"
          alt="logo"
          className="cursor-pointer w-10 "
        />
        <span className="text-2xl font-bold cursor-pointer cursive  ">Strength Store</span>
        </Link>
      </div>
      <nav className="flex gap-10 items-center lg:text-xl md:text-md ">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/product"}>Product</NavLink>
        <NavLink to={"/contact"}>Contact</NavLink>
       
      </nav>
       <NavLink to={"/cart"} className="relative ">
          <FaShoppingCart className="lg:text-2xl md:text-xl" />
          <span className="absolute -top-3 -right-3 bg-blue-200/70  rounded-full px-2 ">
            {totalAmount}
          </span>
        </NavLink>
    </header>
   
  );
}

export default Navbar;
