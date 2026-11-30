import { useState } from "react";

export default function From() {
  let [fullName, setFullName] = useState("Pritam");

  let handleNameChange = (event) => {
    setFullName(event.target.value);
  };
  return (
    <form action="">
      <label htmlFor="name">Full Name</label>
      <input
        placeholder="Enter Full Name"
        type="text"
        value={fullName}
        onChange={handleNameChange}
        id="name"
      />
      <button>Submit</button>
    </form>
  );
}
