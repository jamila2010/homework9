import { FaShoppingCart } from 'react-icons/fa'
import {Link, NavLink} from 'react-router-dom'

function Navbar() {
  return (
    <header className='flex items-center justify-between px-10 py-1 container mx-auto '>
       <div className='flex cursor-pointer'>
         <Link to={"/"} src="./store-logo" alt="logo" width={50} className='cursor-pointer'/>
        <span className='text-xl font-bold cursor-pointer'>Store</span>
        
       </div>
       <nav className='flex gap-4 items-center'>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/product"}>Product</NavLink>
        <NavLink to={"/contact"}>Contact</NavLink>
        <NavLink to={"/cart"} className="relative " >
           <FaShoppingCart className='text-2xl'/>
           <span className='absolute -top-3 -right-3 bg-amber-300/70 rounded-full px-2 '>0</span>
        </NavLink>
       </nav>
    </header>
  )
}

export default Navbar
