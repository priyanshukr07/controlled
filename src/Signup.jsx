import React, { useState } from "react";

const Signup = () => {
  const [username, setUsername] = useState("");

  const handleUsername = (e) => {
    const data = e.target.value.toUpperCase().slice(0, 11);
    console.log(data);
    setUsername(data);
  };
  return (
    <div>
      <input
        value={username}
        onChange={handleUsername}
        placeholder="Username"
        type="text"
      />
    </div>
  );
};

export default Signup;
