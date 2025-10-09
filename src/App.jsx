import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import './App.css'
import { AuthProvider } from "./context/AuthContext";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import AddProduct from "./components/products/AddProduct";
import PrivateRoute from "./components/common/PrivateRoute";
import EditProduct from "./components/products/EditProduct";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import ProductListPage from "./pages/ProductListPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./components/products/ProductDetails";
import OrderPage from "./pages/OrderPage";
import ProfilePage from "./pages/ProfilePage";
import CartPages from "./pages/CartPages";


const App = () => {
  return (
    
      <Router>
        <AuthProvider>
        <div className="d-flex-column min-vh-100">
          <Navbar />
        <main className="main-container flex-grow-1 ">
          <Routes>
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetails/>}/>
             <Route path="/addproduct" element={
              <PrivateRoute>
              <AddProduct />
              </PrivateRoute>
            }
            />
            <Route
             path="/product-update/:id"
             element={
              <PrivateRoute>
                <EditProduct/>
              </PrivateRoute>
             }
            />
            <Route 
            path="/product-list"
            element={<ProductListPage/>}/>

             <Route
          path="/carts"
          element={<PrivateRoute>
            <CartPages/>
          </PrivateRoute>
        }/>

        <Route
        path="/orders"
        element={
          <PrivateRoute>
            <OrderPage/>
          </PrivateRoute>
        }/>

        

          </Routes>

        </main>
        </div>
         <Footer />
         </AuthProvider>
      </Router>
  );
};
export default App;