import { GiH2O } from 'react-icons/gi'
import {useFetch} from '../hooks/useFetch'

function Product() {
    const {data, pending, error}= useFetch()

  return (
    <div>
     {error&& <h2>{error} </h2> }
     {!error && pending&& <h2 className='font-bold text-center'>Loading...</h2> }
     {data&& }
    </div>
  )
}

export default Product
