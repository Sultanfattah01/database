import PrismaticBurst from "../components/background/PrismaticBurst";
import LandingNavBar from "../components/Nav Bars/LandingNavBar";
import InputFieldOne from "../components/Input Fields/InputFieldOne";
import { useState } from "react";

const LandingPage = () => {
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const storeUserInfo = async () => {
    console.log("Button clicked, email value:", inputValue);
    
    if (!inputValue.trim()) {
      setMessage("Please enter an email address");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      console.log("Sending request to server...");
      const res = await fetch("http://localhost:8000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inputValue }),
      });

      console.log("Response status:", res.status);
      const data = await res.json();
      console.log("Response data:", data);

      if (res.ok) {
        setMessage("Successfully joined the waitlist!");
        setInputValue(""); // Clear input on success
      } else {
        setMessage(`Error: ${data.error || 'Something went wrong'}`);
      }
    } catch (err) {
      console.error("Network error:", err);
      setMessage("Network error. Please check if your server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full bg-black h-screen overflow-hidden">
      <div className="absolute inset-0">
        <PrismaticBurst
          animationType="rotate"
          intensity={2}
          speed={0.2}
          distort={0.5}
          paused={false}
          offset={{ x: 0, y: 0 }}
          hoverDampness={0.25}
          rayCount={0}
          mixBlendMode="lighten"
          colors={["#b3005c", "#2a1a8c", "#ccccff"]}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <LandingNavBar />
        <h1 className="text-5xl font-bold mb-4">Welcome to Professor F 🚀</h1>
        <p className="text-lg max-w-xl mb-6">
          Replace your professors with an AI tutor that adapts to your learning
          style.
        </p>
        <InputFieldOne 
          type="email"
          name="email"
          placeholder="Enter your Email to join waitlist"
          value={inputValue}
          onChange={handleChange}
        />
        <button 
          onClick={storeUserInfo}
          disabled={loading}
          className="px-6 py-3 bg-purple-700 hover:bg-purple-800 disabled:bg-purple-500 rounded-xl shadow-lg">
          {loading ? "Joining..." : "Join the Waitlist"}
        </button>
        {message && (
          <p className={`mt-4 ${message.includes('Error') || message.includes('Network') ? 'text-red-500' : 'text-green-500'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default LandingPage;