import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Laser from "./components/Laser/Laser";


export default function AppRouter() {
  return (
  
      <Routes>
        <Route path="/Laser" element={<Laser />} />
      </Routes>
   
  );
}
