import { useDispatch, useSelector } from 'react-redux'

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../redux/CartSlice'

import { Link } from 'react-router-dom'

import Navbar from './Navbar'

function CartItem() {
  const dispatch = useDispatch()

  const cartItems = useSelector(state => state.cart.items)

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div>
      <Navbar />

      <div className='cart-container'>
        <h2>Shopping Cart</h2>

        <h3>Total Amount: ${totalAmount}</h3>

        {cartItems.map(item => (
          <div className='cart-item' key={item.id}>
            <img src={item.image} alt={item.name} />

            <div>
              <h3>{item.name}</h3>

              <p>Unit Price: ${item.price}</p>

              <p>Total: ${item.price * item.quantity}</p>

              <div className='buttons'>
                <button
                  onClick={() =>
                    dispatch(decreaseQuantity(item.id))
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    dispatch(increaseQuantity(item.id))
                  }
                >
                  +
                </button>
              </div>

              <button
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={() => alert('Coming Soon')}
          className='checkout'
        >
          Checkout
        </button>

        <Link to='/plants'>
          <button className='continue'>
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  )
}

export default CartItem