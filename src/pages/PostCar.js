import React, { useState } from "react";
import "../PostCar.css";

function PostCar() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    try {
      const productData = {
        name,
        price,
        phone,
        description,
        image, // base64 string
      };

      const response = await fetch("http://localhost:8080/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      if (response.ok) {
        setMessage("Car posted successfully!");
        setIsSuccess(true);
        setName("");
        setPrice("");
        setPhone("");
        setDescription("");
        setImage("");
      } else {
        setMessage("Something went wrong. Try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error. Try later.");
    }
  };

  return (
    <div className="postcar-wrapper">
      <div className="postcar-form">
        <h2>🚙 Post a New Car</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Car Name"
            required
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            required
          />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            placeholder="Description"
            required
          />
          <input type="file" accept="image/*" onChange={handleImage} required />

          {image && <img src={image} alt="Car Preview" className="car-preview" />}

          <button type="submit">Post Car</button>
        </form>

        {message && (
          <div className={`submit-msg ${isSuccess ? "success" : "error"}`}>{message}</div>
        )}
      </div>
    </div>
  );
}

export default PostCar;