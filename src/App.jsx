import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetalis";
import NotFound from "./pages/NotFoud";
import About from "./pages/About";
import Footer from "./components/Footer";
function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />}/>
      <Route path="/blog/:id" element={<BlogDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element ={<NotFound/>}/>
      
    </Routes>
    <Footer/>
    </>
  );
}

export default App;