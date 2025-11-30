import { useState } from "react";
import Button from "./Button"
import "../css/Login.css"

export default function Login() {
    const [error, setError] = useState("");

    async function logIn() {
        let user = {
            "username": document.getElementsByClassName("username")[0].value,
            "password": document.getElementsByClassName("password")[0].value
        };
        let response = await fetch('http://127.0.0.1:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });
        let body = await response.json();

        if (response.status === 200) {
            sessionStorage.setItem("userToken", body);
            setError("");
        } else {
            setError(body.error);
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
                <span className="error">{error}</span>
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