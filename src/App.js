import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "bootstrap-icons/font/bootstrap-icons.css"
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Agra from "./pages/Agra";
import FatehpurSikri from "./pages/FatehpurSikri";
import Lucknow from "./pages/Lucknow";
import Varanasi from "./pages/Varanasi";
import Mathura from "./pages/Mathura";


function App() {
  return (
    <Router>
      <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/aboutus" element={<About/>}/>
      <Route path="/contactus" element={<Contact/>}/>
      <Route path="/agra" element={<Agra/>}/>
      <Route path="/fatehpursikri" element={<FatehpurSikri/>}/>
      <Route path="/lucknow" element={<Lucknow/>}/>
      <Route path="/varanasi" element={<Varanasi/>}/>
      <Route path="/mathura"  element={<Mathura/>}/>
    </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
