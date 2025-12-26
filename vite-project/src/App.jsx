import "./App.css";
import { NavLink, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <>
      
       <NavLink to="/Home" end>
        Home 
      </NavLink>  |
        <NavLink to="/Contact" end>
        Contact
      </NavLink>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </>
  );
}

export default App;
