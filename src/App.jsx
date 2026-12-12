import React from 'react'
import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import FindLodges from "./pages/FindLodges";
import LodgesDetails from "./pages/LodgesDetails";
import About from "./pages/About";
import Header from "./pages/Header/Header";
import Footer from "./pages/Footer/Footer";
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';

const App = () => {
  return (
    <div>
      <Header/>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/lodges" element={<FindLodges />} />

        <Route path="/lodges:id" element={<LodgesDetails />} />
        
        <Route path="/About" element={<About/>} />
        
        <Route path="/LodgesDetails" element={<LodgesDetails />} />
        
        <Route path="/FindLodges" element={<FindLodges />} />

        <Route path="/LoginPage" element={<LoginPage />} />

        <Route path="/RegisterPage" element={<RegisterPage />} />
      </Routes>

      <Footer/>        
    </div>
  )
}

export default App




