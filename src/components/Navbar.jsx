import { FaShoppingCart } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../context/Context";

function Navbar() {
  const {totalAmount}=useContext(Context)
  return (
    <header className="flex items-center justify-between px-10 py-1 container mx-auto sticky top-0 z-10 bg-white ">
      <div className="flex items-center text-center">
        <Link to={"/"} className="flex gap-1 items-center" >
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmI_CoUIsPe6X6BLHh18CAow1Zsik74OwieQ&s"
          alt="logo"
          className="cursor-pointer w-10"
        />
        <span className="text-xl font-bold cursor-pointer ">Store</span>
        </Link>
      </div>
      <nav className="flex gap-4 items-center">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/product"}>Product</NavLink>
        <NavLink to={"/contact"}>Contact</NavLink>
        <NavLink to={"/cart"} className="relative ">
          <FaShoppingCart className="text-2xl" />
          <span className="absolute -top-3 -right-3 bg-amber-300/70 rounded-full px-2 ">
            {totalAmount}
          </span>
        </NavLink>
      </nav>
    </header>
   
  );
}

export default Navbar;
