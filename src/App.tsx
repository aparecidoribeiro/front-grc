import { AuthInitializer } from "./components/AuthInitializer.tsx"
import AppRoutes from "./routes"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <AuthInitializer>
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
        closeOnClick
        pauseOnHover
      />
    </AuthInitializer>
  )
}

export default App
