import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Favorite from "./Pages/Favorite";
import Personal from "./Pages/Personal";
import Learning from "./Pages/Learning";
import Work from "./Pages/Work";
import ProtectedRoutes from "./Components/ProtectedRoutes";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <div>
      <ToastContainer />
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </div>
  );
}

// 👇 AppLayout handle karega Navbar conditionally
function AppLayout() {
  const location = useLocation();
  const hideNavbarPaths = ["/login"]; // yaha wo pages jaha Navbar nahi chahiye

  return (
    <>
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}

      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoutes />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/All" element={<Dashboard />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/personal" element={<Personal />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/work" element={<Work />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
