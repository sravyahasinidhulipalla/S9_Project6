import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/styles.css";

function Master() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage(localStorage.getItem("msg") || "");
  }, []);

  const handleChange = (e) => {
    setMessage(e.target.value);
    localStorage.setItem("msg", e.target.value);
  };
const clearLocalStorage = () => {
  localStorage.clear();
  setMessage("");
};

  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="page">
        <h1>This is the Main Page</h1>
        <p>I belongs to --- CSE</p>

        <textarea
          className="msg-box"
          placeholder="Enter message here"
          value={message}
          onChange={handleChange}
        />

       <button onClick={clearLocalStorage} className="clear-btn">
  Clear Local Storage
</button>


        
      </div>
    </>
  );
}

export default Master;
