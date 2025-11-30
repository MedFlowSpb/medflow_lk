import "../css/Header.css"
import logo from "../imgs/logo.png"

export default function Header() {
    return (
        <header>
            <img src={logo} alt=""></img>
            <span id="Med">Med</span>
            <span id="Flow">Flow</span>
        </header>
    )
}