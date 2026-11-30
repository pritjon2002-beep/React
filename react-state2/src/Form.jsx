import { useState } from "react";

export default function From() {
  let [fullName, setFullName] = useState("Pritam");
  let [email, setEmail] = useState("prit@gmail.com");

  let handleNameChange = (event) => {
    setFullName(event.target.value);
  };

  let handleEmail = (event)=>{
    setEmail(event.target.value)
  }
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

      <label htmlFor="email">Email</label>
      <input
        placeholder="Enter Email"
        type="email"
        value={email}
        onChange={handleEmail}
        id="email"
      />
      <button>Submit</button>
    </form>
  );
}
