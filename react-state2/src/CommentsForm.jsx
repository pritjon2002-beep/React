import { useState } from "react";

export default function CommentsForm({addNewComment}) {
  let [formData, setFormData] = useState({
    username: "",
    remarks: "",
    rating: 5,
  });

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    console.log(formData);
    addNewComment(formData);
    event.preventDefault();
    setFormData({
        username: "",
    remarks: "",
    rating: 5,
    })
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <h4>Give A Comment</h4>
        <label htmlFor="username">Username : </label>
        <input
          type="text"
          placeholder="username"
          value={formData.username}
          name="username"
          onChange={handleInputChange}
          id="username"
        />
        <br />
        <label htmlFor="remarks">Remarks : </label>
        <textarea
          placeholder="Add Remarks"
          value={formData.remarks}
          name="remarks"
          onChange={handleInputChange}
          id="remarks"
        />
        <br />
        <label htmlFor="rating">Rating : </label>
        <input
          type="number"
          placeholder="rating"
          value={formData.rating}
          name="rating"
          onChange={handleInputChange}
          id="rating"
          min={1}
          max={5}
        />
        <br />
        <button>Add Comment</button>
      </form>
    </div>
  );
}
