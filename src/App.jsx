import React from 'react'
import Navbar from './components/Navbar/Navbar';
import { BrowserRouter ,Routes ,Route } from 'react-router-dom';
import Home from './components/pages/Home/Home';
import Footer from './components/Footer/Footer';
import Contact from './components/pages/Contact/Contact';
import About from "./components/pages/About/About";
import Login from './components/pages/Login/Login';
import Allproduct from './components/pages/Allproduct/Allproduct';
import Cart from './components/pages/Cart/Cart';
function App() {
  return (
    <div>
      <BrowserRouter>
       <Navbar/><br />
      <Routes >
          <Route path='/' element={<Home/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/allproduct' element={<Allproduct/>}/>
          <Route path='/cart' element={<Cart/>}/>

      </Routes>
      <Footer/>
      </BrowserRouter>
     
    </div>
  )
}

export default App

