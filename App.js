import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/login";
import Aboutalborg from "./pages/Aboutalborg";
import Signup from "./pages/Signup";
import TestsPackages from "./pages/TestsPackages";
import Branches from "./pages/Branches";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />   
        <Route path="/login" element={<Login />} /> 
        <Route path="/Home" element={<Home />} />    {/* صفحة Home */}
        <Route path="/about" element={<Aboutalborg />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/tests" element={<TestsPackages />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/Aboutalborg" element={<Aboutalborg />} />

      </Routes>
    </Router>
  );
}

export default App;
