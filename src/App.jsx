import { Routes, Route } from "react-router-dom";
import BottomNav from "./components/BottomNav";
import Chats from "./pages/Chats";
import Calls from "./pages/Calls";
import Updates from "./pages/Updates";
import Tools from "./pages/Tools"
;

export default function App() {
  return (
    <div className="min-h-screen bg-[#111b21] text-white flex flex-col justify-between">
    
      <Routes>
        <Route path="/" element={<Chats />} />
        <Route path="/calls" element={<Calls/>} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/tools" element={<Tools/>}/>
      </Routes>
      <BottomNav/>
    </div>
  )
}