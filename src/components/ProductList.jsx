import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/CartSlice'
import Navbar from './Navbar'

const plants = [
  {
    id: 1,
    name: 'Snake Plant',
    price: 20,
    category: 'Indoor',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',
  },

  {
    id: 2,
    name: 'Peace Lily',
    price: 25,
    category: 'Indoor',
    image:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735',
  },

  {
    id: 3,
    name: 'Aloe Vera',
    price: 18,
    category: 'Succulent',
    image:
      'https://images.unsplash.com/photo-1459156212016-c812468e2115',
  },

  {
    id: 4,
    name: 'Cactus',
    price: 15,
    category: 'Succulent',
    image:
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a',
  },

  {
    id: 5,
    name: 'Fern',
    price: 22,
    category: 'Outdoor',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b',
  },

  {
    id: 6,
    name: 'Palm Plant',
    price: 30,
    category: 'Outdoor',
    image:
      'https://images.unsplash.com/photo-1512428813834-c702c7702b78',
  },
]

function ProductList() {
  const dispatch = useDispatch()

  const cartItems = useSelector(state => state.cart.items)

  const isAdded = id => {
    return cartItems.some(item => item.id === id)
  }

  return (
    <div>
      <Navbar />

      <div className='products'>
        {plants.map(plant => (
          <div className='card' key={plant.id}>
            <img src={plant.image} alt={plant.name} />

            <h3>{plant.name}</h3>

            <p>Category: {plant.category}</p>

            <p>${plant.price}</p>

            <button
              disabled={isAdded(plant.id)}
              onClick={() => dispatch(addToCart(plant))}
            >
              {isAdded(plant.id) ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList