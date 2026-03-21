import { useState } from "react";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    console.log("Subscribed:", email);

    // reset form
    setEmail("");
  };

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-2 mt-24">
      <h1 className="md:text-4xl text-2xl font-semibold">Never Miss a Deal!</h1>

      <p className="md:text-lg text-gray-500/70 pb-8">
        Subscribe to get the latest offers, new arrivals, and exclusive
        discounts
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center w-full max-w-2xl"
      >
        <div className="flex w-full md:h-13 h-12">
          <input
            className="border border-gray-300 h-full border-r-0 outline-none w-full px-3 text-gray-500 rounded-l-md"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="submit"
            className="md:px-12 px-8 h-full text-white bg-primary hover:bg-primary-dull transition cursor-pointer rounded-r-md"
          >
            Subscribe
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm mt-2">{error}</p>
        )}
      </form>
    </div>
  );
};

export default NewsLetter;