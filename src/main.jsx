import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById('root')).render(
  <AuthProvider> {/* give App access to auth data. Everything inside App can access context. */}
    <App />
  </AuthProvider>
)
