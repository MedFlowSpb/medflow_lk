import "../css/App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Login from "./Login";
import SelectRole from "./SelectRole";

export default function App() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/select-role" element={<SelectRole />} />
            </Routes>
        </Router>
    )
}