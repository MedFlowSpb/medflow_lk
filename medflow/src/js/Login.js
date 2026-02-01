import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button"
import "../css/Login.css"
import { request } from "./helper";
import Error from "./Error";

export default function Login() {
    const [error, setError] = useState("");
    const [errorKey, setErrorKey] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("userToken");

        if (token) {
            navigate("/select-role");
        }
    }, [navigate]);

    useEffect(() => {
        let form = document.getElementsByClassName('form')[0];

        form.addEventListener('keydown', (event) => {
            let key = event.which || event.keyCode;
            if (key === 13) logIn();
        });
    });

    async function logIn() {
        let user = {
            "username": document.getElementsByClassName("username")[0].value,
            "password": document.getElementsByClassName("password")[0].value
        };

        let response = await request("POST", "/auth/login", "", user)

        if (response.status === 200) {
            sessionStorage.setItem("userToken", response.body.accessToken);
            sessionStorage.setItem("userData", JSON.stringify(response.body.employee));
            setError("");
            navigate("/select-role");
        } else {
            setErrorKey(prev => prev + 1);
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
            <Error key={errorKey} message={error} />
            <main>
                <div className="form">
                    <input className="username" placeholder="Имя пользователя" />
                    <input type="password" className="password" placeholder="Пароль" />
                    <Button type="toggle hidden" handler={toggleVisibility} />
                    <Button type="login" caption={"Войти"} handler={logIn} />
                </div>
            </main>
        </>
    )
}