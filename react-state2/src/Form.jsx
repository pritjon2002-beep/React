import { useState } from "react";

export default function From() {
  let [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  let handleInputChange = (event) => {
    let fieldName = event.target.name;
    let newValue = event.target.value;

    setFormData((currData) => {
      return { ...currData, [fieldName]: newValue };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData({
      fullName: "",
      email: "",
      password: "",
    });
  };

  return (
    <form action="" onSubmit={handleSubmit}>
      <label htmlFor="name">Full Name</label>
      <input
        placeholder="Enter Full Name"
        type="text"
        value={formData.fullName}
        onChange={handleInputChange}
        id="name"
        name="fullName"
      />

      <br />

      <label htmlFor="email">Email</label>
      <input
        placeholder="Enter Email"
        type="text"
        value={formData.email}
        onChange={handleInputChange}
        id="email"
        name="email"
      />
      <br />

      <label htmlFor="password">Password</label>
      <input
        placeholder="Enter password"
        type="text"
        value={formData.password}
        onChange={handleInputChange}
        id="password"
        name="password"
      />
      <br />

      <button>Submit</button>
    </form>
  );
}
