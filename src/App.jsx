import React,{useEffect} from 'react';
import './App.css';
import Home from'./Components/Home';

import About from './Components/About';
import  Sign  from  './Components/Sign';
import  Blog  from  './Components/Blog';
import  Cart  from  './Components/Cart';
import  Order  from  './Components/Order';
import { HashRouter,Routes,Route } from 'react-router-dom';
import Aos from 'aos';
import 'Aos/dist/aos.css';

function App() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
       <HashRouter><Routes>
        <Route path="/" element={<Home/>}/>
       
         <Route path="/About" element={<About/>}/>
         <Route path="/Sign" element={<Sign/>}/>
         <Route path="/Blog" element={<Blog/>}/>
         <Route path="/Cart" element={<Cart/>}/>
         <Route path="/Order" element={<Order/>}/>
        </Routes></HashRouter>


    </>
  );
}

export default App;