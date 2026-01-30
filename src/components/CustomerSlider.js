import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import "../CustomerSlider.css";

import customer1 from "../assets/customer1.jpg";
import customer2 from "../assets/customer2.jpg";
import customer3 from "../assets/customer3.jpg";
import customer4 from "../assets/customer4.jpg";
import customer5 from "../assets/customer5.jpg";
import customer6 from "../assets/customer6.jpg";

const customers = [
  {
    name: "Amar Sharma",
    image: customer1,
    feedback: "Absolutely thrilled with my new ride! 💯",
  },
  {
    name: "Priya Kapoor",
    image: customer2,
    feedback: "Smooth process, luxury service.",
  },
  {
    name: "Ravi Menon",
    image: customer3,
    feedback: "Top-notch cars and top-notch experience!",
  },
  {
    name: "Sneha Roy",
    image: customer4,
    feedback: "Luxury feels at the best price 👌",
  },
  {
    name: "Darshan Mehta",
    image: customer5,
    feedback: "Super fast process. Highly recommend!",
  },
  {
    name: "Nikita Chauhan",
    image: customer6,
    feedback: "Loved my BMW ❤️ Thank you, team!",
  },
];

const CustomerGrid = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="customer-section">
      <h2 className="customer-heading">OUR HAPPY CUSTOMERS</h2>
      <div className="grid">
        {customers.map((cust, index) => (
          <div className="card" key={index} data-aos="fade-up">
            <div className="card-frame">
              <img src={cust.image} alt={cust.name} className="profile-img" />
              <div className="text">
                <h3>{cust.name}</h3>
                <p>{cust.feedback}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerGrid;