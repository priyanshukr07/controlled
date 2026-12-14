import React, { useState } from "react";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // SyntheticBaseEvent : wrapper around js pointerEvent to provide some common functionality across all browsers.
  const handleUsername = (e) => {
    const value = e.target.value.toUpperCase().slice(0, 11);
    console.log("Username:", value);
    setUsername(value);
  };

  const handlePassword = (e) => {
    const value = e.target.value;
    console.log("Password:", value);
    setPassword(value);
  };

  const validation = {
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numeric: /[0-9]/.test(password),
    special: /[^A-Za-z0-9\s]/.test(password),
    minLength: password.length >= 8,
  };

  const validation_len = Object.values(validation).filter((value) => value).length;
  console.log(validation_len);

  const {uppercase, lowercase, special, numeric, pass_length} = validation

  const strength = validation_len>=5? "STRONG" : validation_len > 2 ? "MEDIUM" : "WEAK"


  return (
    <div>
      <input
        value={username}
        onChange={handleUsername}
        placeholder="Username"
        type="text"
      />
      <input
        value={password}
        onChange={handlePassword}
        placeholder="Password"
        type="password"
      />
        <div className="container">
            <div className="indicator" style={{width: strength==="WEAK" ? "33%" : strength === "MEDIUM" ? "66%" : "100%", backgroundColor: strength === "WEAK" ? "red" : strength === "MEDIUM" ? "yellow" : "green"}}></div>
        </div>
      <ul>
        <li style={{ color: validation.uppercase ? "green" : "red" }}>
          At least one uppercase
        </li>
        <li style={{ color: validation.lowercase ? "green" : "red" }}>
          At least one lowercase
        </li>
        <li style={{ color: validation.numeric ? "green" : "red" }}>
          At least one numeric character
        </li>
        <li style={{ color: validation.special ? "green" : "red" }}>
          At least one special character
        </li>
        <li style={{ color: validation.minLength ? "green" : "red" }}>
          At least 8 characters
        </li>
      </ul>
    </div>
  );
};

export default Signup;