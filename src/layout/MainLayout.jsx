import {Outlet} from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MainLayout() {
  return (
    <div className='flex flex-col min-h-screen pt-1 relative'>
      <header>
        <nav><Navbar/> </nav>
      </header>
      <main className='grow container mx-auto px-20 py-5'>
        <Outlet/>
      </main>
      <footer >
      <Footer/>   
      </footer>
    </div>
  )
}

export default MainLayout
