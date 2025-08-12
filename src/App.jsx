import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './Layout/AppLayout'; // Adjust path if needed
import Home from './pages/Home/Home.jsx';
import About from './pages/About/index.jsx';
import Contact from './pages/contact/Contact';
import FAQs from './pages/FAQs/FAQs.jsx';
import Price from './pages/price/Price.jsx';
import Banking from './pages/price/Banking.jsx';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
      <Route index element={<Home/>}/>
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="price" element={<Price />} />
        <Route path="FAQs" element={<FAQs />} />
        <Route path='banking' element={<Banking/>}/>
        {/* Add more nested routes here */}
      </Route>
    </Routes>
  );
};

export default App;
