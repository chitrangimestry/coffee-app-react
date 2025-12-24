import React from "react";

function SignupForm() {
  return (
    <form className="flex flex-col w-full h-full justify-center items-center mt-4">
      <div className="flex flex-row w-full h-full gap-4 justify-center items-center">
        <div className="flex flex-col w-1/2 gap-4">
          <label
            htmlFor="firstName"
            className="text-lg font-semibold text-emerald-800"
          >
            First Name
          </label>
          <input
            type="text"
            placeholder="e.g George"
            className="w-full h-8 p-4 border border-green-800 rounded-lg outline-none text-emerald-800"
            style={{ paddingLeft: "0.7rem" }}
          />
        </div>
        <div className="flex flex-col w-1/2 gap-4">
          <label
            htmlFor="lastName"
            className="text-lg font-semibold text-emerald-800"
          >
            Last Name
          </label>
          <input
            type="text"
            placeholder="e.g Milwaukee"
            className="w-full h-8 p-4 border border-green-800 rounded-lg outline-none text-emerald-800"
            style={{ paddingLeft: "0.7rem" }}
          />
        </div>
      </div>
      <div className="flex flex-col w-full gap-4 mt-4">
        <label
          htmlFor="email"
          className="text-lg font-semibold text-emerald-800"
        >
          Email Address
        </label>
        <input
          type="email"
          placeholder="e.g 2tGp3@example.com"
          className="w-full h-8 p-4 border border-green-800 rounded-lg outline-none text-emerald-800"
          style={{ paddingLeft: "0.7rem" }}
        />
      </div>
    </form>
  );
}

export default SignupForm;
