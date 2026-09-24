import {
    useEffect,
    useState
} from "react";


export default function Toast() {

    const [message, setMessage] =
        useState("");


    useEffect(() => {

        window.tooleryToast =
            (newMessage) => {

                setMessage(newMessage);

                clearTimeout(
                    window.__tooleryToastTimer
                );


                window.__tooleryToastTimer =
                    setTimeout(() => {

                        setMessage("");

                    }, 3200);

            };


        return () => {

            delete window.tooleryToast;

        };

    }, []);


    if (!message) {
        return null;
    }


    return (
        <div
            id="toolery-toast"
            className="show"
        >
            {message}
        </div>
    );
}


export const toast = (message) => {

    if (window.tooleryToast) {
        window.tooleryToast(message);
    }

};