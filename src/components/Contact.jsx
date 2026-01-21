import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/contact.css";
import profile from "../assets/profile.jpeg";

function Contact() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setMsg(localStorage.getItem("msg"));
  }, []);

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="contact-container">
        <div className="contact-card">
          <img src={profile} alt="Profile" />

          <h2>Contact Details</h2>
          <p><b>Name:</b> Sravya Hasini</p>
          <p><b>Department:</b> CSE</p>

          <div className="received-box">
            <h3>Message</h3>
            <p>{msg || "No message yet"}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
