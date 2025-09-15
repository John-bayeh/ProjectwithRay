import React, { useState } from "react";
import "./index.css";

export default function App() {
  const [name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://formspree.io/f/xdkljaqo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email: Email,
        message
      })
    });

    if (response.ok) {
      setStatus("SUCCESS");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setStatus("ERROR");
    }
  };

  const handleCancel = () => {
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div>
      <div className="border border-gray-300 w-full h-auto bg-blue-200">
        <form
          onSubmit={handleSubmit}
          className="text-center shadow-md border border-black m-24 rounded-lg p-10 bg-white"
        >
          <label className="font-bold">Name</label>
          <br />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your Name please...."
            className="border border-gray-400 p-1 rounded-md w-full"
            required
          />
          <br />

          <label className="font-bold">Email</label>
          <br />
          <input
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email please...."
            className="border border-gray-400 p-1 rounded-md w-full"
            type="email"
            required
          />
          <br />

          <label className="font-bold">Message</label>
          <br />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter Your message here..."
            className="border border-gray-400 p-1 rounded-md w-full"
            required
          />
          <br />

          <div className="flex flex-wrap gap-3 mx-10">
            <button
              type="submit"
              className="border border-gray-200 p-3 rounded-lg text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="border border-gray-200 p-3 rounded-lg bg-red-200"
            >
              Cancel
            </button>
          </div>
        </form>

        {status === "SUCCESS" && (
          <p className="text-green-600 font-bold mt-4 text-center">
            ✅ Thank you! Your message has been sent.
          </p>
        )}
        {status === "ERROR" && (
          <p className="text-red-600 font-bold mt-4 text-center">
            ❌ Oops! Something went wrong. Please try again.
          </p>
        )}
      </div>
    </div>
  );
}
