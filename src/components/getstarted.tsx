import React, { useState } from 'react';

const GetStartedEmail: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would handle the form submission, e.g., send the email to an API
    console.log('Submitted email:', email);
    // You can add validation logic here as well
  };

  return (
    <section className="bg-black text-white py-12 px-4 md:py-16">
      <div className="max-w-[950px] mx-auto text-center">
        <h3 className="text-xl md:text-2xl font-normal mb-4">
          Ready to watch? Enter your email to create or restart your membership.
        </h3>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2"
        >
          {/* Email Input */}
          <input
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="Email address"
            className="w-full md:w-3/5 lg:w-3/6 p-4 text-white bg-black border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder-gray-400 text-base md:text-lg"
          />
          {/* Get Started Button */}
          <button
            type="submit"
            className="w-1/2 md:w-1/5 lg:w-1/6 px-4 py-4 md:py-4 bg-red-600 text-white text-lg md:text-xl font-semibold rounded-md flex items-center justify-center whitespace-nowrap hover:bg-red-700 transition-colors duration-200"
          >
            Get Started
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
};

export default GetStartedEmail;