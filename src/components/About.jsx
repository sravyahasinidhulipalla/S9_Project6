import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/styles.css";

function About() {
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

      <div className="page">
        <h1>This is About Page</h1>
        <p>I belongs to --- CSE</p>

        <div className="received-box">
          <h3>Message</h3>
          <p>{msg || "No message yet"}</p>
        </div>
      </div>
    </>
  );
}

export default About;
