import React from "react";

function LoginForm() {
  return (
    <form className="flex flex-col w-120 h-full justify-center items-center mt-4">
      <div className="flex flex-col w-full gap-4">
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
      <div className="flex flex-col w-full gap-4 mt-4">
        <label
          htmlFor="password"
          className="text-lg font-semibold text-emerald-800"
        >
          Password
        </label>
        <input
          type="password"
          placeholder="e.g 2tGp3@example.com"
          className="w-full h-8 p-4 border border-green-800 rounded-lg outline-none text-emerald-800"
          style={{ paddingLeft: "0.7rem" }}
        />
      </div>
      <div className="flex flex-row w-full justify-center items-center mt-8">
        <button className="mt-6 w-1/2 h-10 bg-emerald-900 text-white font-bold rounded-lg hover:bg-emerald-800 transition duration-300 ease-in-out">
          <p>Log in</p>
        </button>
      </div>
    </form>
  );
}

export default LoginForm;
