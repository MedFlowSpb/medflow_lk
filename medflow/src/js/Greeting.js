import { useEffect, useState } from "react";
import "../css/Greeting.css";

export default function Greeting({ userName, patronymic, storageKey = "greeting_shown" }) {
    const [greeting, setGreeting] = useState("");
    const [showGreeting, setShowGreeting] = useState(false);
    const [hasShownGreeting, setHasShownGreeting] = useState(false);

    useEffect(() => {
        const greetingShown = sessionStorage.getItem(storageKey);

        if (greetingShown === "true") {
            setHasShownGreeting(true);
            return;
        }

        if (userName && patronymic) {
            setGreeting(`Здравствуйте, ${userName} ${patronymic}!`);
        }

        const firstTimer = setTimeout(() => {
            setShowGreeting(true);
            sessionStorage.setItem(storageKey, "true");
        }, 500);

        const secondTimer = setTimeout(() => {
            setShowGreeting(false);
            setTimeout(() => {
                setGreeting("");
            }, 300);
        }, 3000);

        return () => {
            clearTimeout(firstTimer);
            clearTimeout(secondTimer);
        };
    }, [userName, patronymic, storageKey]);

    if (!greeting || hasShownGreeting) return null;

    return (
        <span className={`greeting ${showGreeting ? 'show' : 'hide'}`}>
            {greeting}
        </span>
    );
}