
import './App.css';
import NavBar from './component/NavBar';
import {Route ,Routes} from 'react-router-dom';
import AddProduct from './component/AddProduct';
import EditProduct from './component/EditProduct';
import Home from './component/Home';

function App() {
  return (
    <>
    <NavBar/>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/addProduct" element={<AddProduct />} />
      <Route path="/editProduct" element={<EditProduct />} />
        
    </Routes>
    </>

  );
}

export default App;
