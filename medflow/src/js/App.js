import "../css/App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Login from "./Login";
import SelectRole from "./SelectRole";
import Doctor from "./Doctor";
import Dispencer from "./Dispencer";
import Administrator from "./Administrator";

export default function App() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/select-role" element={<SelectRole />} />
                <Route path="/doctor-panel" element={<Doctor />}/>
                <Route path="/dispencer-panel" element={<Dispencer />}/>
                <Route path="/admin-panel" element={<Administrator />}/>
            </Routes>
        </Router>
    )
}