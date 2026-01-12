import './App.css';
import NavBar from './component/NavBar';
import { Routes, Route, Navigate } from 'react-router-dom';
import AddProduct from './component/AddProduct';
import EditProduct from './component/EditProduct';
import Home from './component/Home';
import Login from './component/Login';
import Signup from './component/Signup';
import Register from './component/Register';

function App() {
  // Simulated login state
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <>
      <NavBar />
      <Routes>
        {/* Login */}
        <Route path="/" element={isLoggedIn ? <Navigate to="/home" /> : <Login />} />

        {/* Signup & Register */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route path="/home" element={isLoggedIn ? <Home /> : <Navigate to="/" />} />
        <Route path="/addProduct" element={isLoggedIn ? <AddProduct /> : <Navigate to="/" />} />
        <Route path="/editProduct/:id" element={isLoggedIn ? <EditProduct /> : <Navigate to="/" />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
