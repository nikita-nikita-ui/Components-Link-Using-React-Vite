import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2>My Site</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        
        </div>
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="home-content">
      <h1>Welcome to Pearl Organisation</h1>
      <p>Pearl Organisation is a leader in delivering innovative digital solutions worldwide.</p>
      <p>We specialize in building modern web applications using React and cutting-edge tech.</p>
      <p>Our team is dedicated to creating user-friendly experiences for every client.</p>
      <p>We believe in excellence, transparency, and continuous growth in the tech industry.</p>
      <p>Join us on our journey to redefine the future of web development and design.</p>
    </div>
        } />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;