import "../css/App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Login from "./Login";
import SelectRole from "./SelectRole";
import Doctor from "./Doctor";
import Dispencer from "./Dispencer";
import Administrator from "./Administrator";
import EmployeesManagment from "./EmployeesManagment";
import OfficesManagment from "./OfficesManagment";
import ShiftsManagment from "./ShiftsManagment";
import StatisticsPanel from "./StatisticsPanel";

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
                <Route path="/employees-management" element={<EmployeesManagment />}/>
                <Route path="/offices-management" element={<OfficesManagment />}/>
                <Route path="/shifts-management" element={<ShiftsManagment />}/>
                <Route path="/statistics-panel" element={<StatisticsPanel />}/>
            </Routes>
        </Router>
    )
}