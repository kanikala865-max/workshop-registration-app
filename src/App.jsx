import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    const duplicate = participants.find(
      (participant) => participant.email === email
    );

    if (duplicate) {
      setMessage("You have already registered!");
      return;
    }

    const newParticipant = { name, email };
    setParticipants([...participants, newParticipant]);

    setMessage("Registration Successful!");
    setName("");
    setEmail("");
  };

  return (
    <div>
      <h1>Workshop Registration App</h1>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <button type="submit">Register</button>
      </form>

      <h3>{message}</h3>

      <h2>Participants List</h2>
      <ul>
        {participants.map((participant, index) => (
          <li key={index}>
            {participant.name} - {participant.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;