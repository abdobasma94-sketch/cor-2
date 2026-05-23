import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AboutUs from './components/AboutUs'
import ProductList from './components/ProductList'
import CartItem from './components/CartItem'

function Home() {
  return (
    <div className='home'>
      <div className='overlay'>
        <h1>Paradise Nursery</h1>

        <p>
          Welcome to Paradise Nursery, your favorite online
          plant shop.
        </p>

        <Link to='/plants'>
          <button>Get Started</button>
        </Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/about' element={<AboutUs />} />

        <Route path='/plants' element={<ProductList />} />

        <Route path='/cart' element={<CartItem />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App