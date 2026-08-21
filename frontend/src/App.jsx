import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Lyrics from "./pages/Lyrics";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/authProvider";


import SongDetails from "./pages/SongDetails";


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/lyrics" element={<ProtectedRoute><Lyrics/></ProtectedRoute>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register />} />
          <Route path="/song/:id" element={<SongDetails />} />
        </Routes>
        
      </BrowserRouter>
    </AuthProvider>
  );
}
