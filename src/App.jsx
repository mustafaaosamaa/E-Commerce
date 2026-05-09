import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import Admin from "./pages/Admin";
import Navbar from "./components/Navbar";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

function App() {
  return (
    <BrowserRouter>
      <PayPalScriptProvider
        options={{
          clientId: "ARZn_rRyUJglDcNGj9C43HjT2bKcMb6AWmMFsQl8ZUBt_p6lHXJShDPTSCSuOuLSbmnil_-zMSyHDZxo",
          currency: "USD",
        }}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
          />
        </Routes>
      </PayPalScriptProvider>
    </BrowserRouter>
  );
}

export default App;