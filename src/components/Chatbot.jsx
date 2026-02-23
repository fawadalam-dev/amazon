import React from "react";
const Chatbot = ({ name, setMyRoom }) => {
    return (
        <div>This is Chatbot

            <h1>{name}</h1>

            <input type="text" name="name" id="name" onChange={(e) => setMyRoom(e.target.value)} />
        </div>
    )
}
export default Chatbot;