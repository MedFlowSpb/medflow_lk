import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button"
import "../css/Login.css"
import { request } from "./helper";

export default function Login() {
    const [error, setError] = useState("");
    const [showError, setShowError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (error) {
            setShowError(true);
            const timer = setTimeout(() => {
                setShowError(false);
                setTimeout(() => setError(""), 300);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [error]);

    useEffect(() => {
        const token = sessionStorage.getItem("userToken");

        if (token) {
            navigate("/select-role");
        }
    }, [navigate]);

    async function logIn() {
        let user = {
            "username": document.getElementsByClassName("username")[0].value,
            "password": document.getElementsByClassName("password")[0].value
        };

        let response = await request("/auth/login", user)

        if (response.status === 200) {
            sessionStorage.setItem("userToken", response.body.accessToken);
            sessionStorage.setItem("userData", JSON.stringify(response.body.employee));
            setError("");
            setShowError(false);
            navigate("/select-role");
        } else {
            setError(response.body.error);
        }
    }

    function toggleVisibility() {
        let input = document.getElementsByClassName('password')[0];
        let btn = document.getElementsByClassName('toggle')[0];

        if (input.type === 'text') {
            input.type = 'password';
            btn.classList.remove('visible');
            btn.classList.add('hidden');
        } else {
            input.type = 'text';
            btn.classList.remove('hidden');
            btn.classList.add('visible');
        }
    }

    return (
        <>
            <main>
                <span className={`error ${showError ? 'show' : 'hide'}`}>{error}</span>
                <div className="form">
                    <input className="username" placeholder="Имя пользователя"></input>
                    <input type="password" className="password" placeholder="Пароль"></input>
                    <Button type="toggle hidden" handler={toggleVisibility} />
                    <Button type="login" caption={"Войти"} handler={logIn} />
                </div>
            </main>
        </>
    )
}