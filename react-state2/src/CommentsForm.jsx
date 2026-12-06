import { useState } from "react";
 import { useFormik } from 'formik';
 
  const validate = values => {
   const errors = {};
   if (!values.username.trim()) {
     errors.username = 'UserName cannot be empty';
   } else if (values.username.length > 20) {
     errors.username = 'Must be 20 characters or less';
   }
 
  if (values.rating === "") {
  errors.rating = "Rating is required";
} else if (Number(values.rating) < 1 || Number(values.rating) > 5) {
  errors.rating = "Rating must be between 1 and 5";
}
 
   if (!values.remarks.trim()) {
     errors.remarks = 'Remarks should not be empty';
   }
 
   return errors;
 }; 

export default function CommentsForm({addNewComment}) {
  // let [formData, setFormData] = useState({
  //   username: "",
  //   remarks: "",
  //   rating: 5,
  // });

     const formik = useFormik({
     initialValues: {
       username: "",
    remarks: "",
    rating: 5,
     },
     validate,
    onSubmit: (values, { resetForm }) => {
  addNewComment(values);
  resetForm();
},
   });

  // let handleInputChange = (event) => {
  //   setFormData((currData) => {
  //     return { ...currData, [event.target.name]: event.target.value };
  //   });
  // };

  // let handleSubmit = (event) => {
  //   console.log(formData);
  //   addNewComment(formData);
  //   event.preventDefault();
  //   setFormData({
  //       username: "",
  //   remarks: "",
  //   rating: 5,
  //   })
  // };

  return (
    <div>
      <form action="" onSubmit={formik.handleSubmit}>
        <h4>Give A Comment</h4>
        <label htmlFor="username">Username : </label>
        <input
          type="text"
          placeholder="username"
          value={formik.values.username}
          name="username"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          id="username"
        />
        {formik.touched.username && formik.errors.username && (
          <p style={{ color: "red" }}> {formik.errors.username} </p>
        )}
        <br />
        <label htmlFor="remarks">Remarks : </label>
        <textarea
          placeholder="Add Remarks"
          value={formik.values.remarks}
          name="remarks"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          id="remarks"
        />
        {formik.touched.remarks && formik.errors.remarks && (
          <p style={{ color: "red" }}>{formik.errors.remarks} </p>
        )}
        <br />
        <label htmlFor="rating">Rating : </label>
        <input
          type="number"
          placeholder="rating"
          value={formik.values.rating}
          name="rating"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          id="rating"
          min={1}
          max={5}
        />
        {formik.touched.rating && formik.errors.rating && (
          <p style={{ color: "red" }}>{formik.errors.rating} </p>
        )}
        <br />
        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}
