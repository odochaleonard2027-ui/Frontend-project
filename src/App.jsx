
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import FindLodges from "./pages/FindLodges";
import LodgesDetails from "./pages/LodgesDetails";

import "./App.css";

function App() {

  return (
    <BrowserRouter>

      <header className="navbar">

        <Link to="/" className="logo">
          Students<span>Lodge</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/lodges">Find Lodges</Link>
          <a href="/#about">About Us</a>
        </nav>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="register-btn">Register</button>
        </div>

      </header>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/lodges" element={<FindLodges />} />

        <Route path="/lodge/:id" element={<LodgeDetails />} />

      </Routes>

      <footer>
        <h2>Students Lodge</h2>
        <p>Find Your Space. Feel at Home.</p>
        <p>© 2026 Students Lodge. All rights reserved.</p>
      </footer>

    </BrowserRouter>
  );
}

export default App;
