import {RouterProvider, createBrowserRouter} from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import CartPage from './pages/CartPage'


function App() {
const routes= createBrowserRouter([
  {
    path:'/',
    element: <MainLayout/>,
    children:[
      {
        index:true,
        element: <Home/>,
      },
      {
        path: 'about',
        element:<About/>,
      },
      {
        path:"product",
        element:<Product/>,
      },
      {
        path:"contact",
        element:<Contact/>
      },
      {
        path:"cart",
        element: <CartPage/>
      }
    ]
  }
])

  return <RouterProvider router={routes} />
}

export default App
