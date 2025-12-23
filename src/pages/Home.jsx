import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

function Home() {
  const [visible, setVisible] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const handleOpenLogin = () => {
    setVisible(true);
  };
  const handleCloseLogin = () => {
    setVisible(false);
  };
  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex flex-row items-center justify-between bg-[#fafafa] h-20 shadow-lg shadow-stone-300 rounded-b-2xl w-full">
        <NavLink className="normal-case text-xl text-amber-950 m-4 " to="/">
          Pillow & Pour
        </NavLink>
        <div className="flex flex-row items-center justify-between m-4">
          <NavLink to="/">
            <p className="m-4 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4">
              Home
            </p>
          </NavLink>
          <NavLink to="/menu">
            <p className="m-4 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4">
              Menu
            </p>
          </NavLink>
          <NavLink to="/about">
            <p className="m-4 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4">
              About Us
            </p>
          </NavLink>
        </div>
        <div className=" flex flex-row items-center justify-center m-2">
          <NavLink
            to="/login"
            onClick={(e) => {
              e.preventDefault();
              handleOpenLogin();
            }}
          >
            <p className="mr-2 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4">
              Login{" "}
            </p>
          </NavLink>
          <span className="mr-2"> / </span>
          <NavLink to="/signup" onClick={(e) => {
              e.preventDefault();
              setShowSignup(true);
            }}>
            <p className="mr-2 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4">
              Sign Up
            </p>
          </NavLink>
        </div>
      </div>
      {visible && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
          <div className="bg-white p-6 rounded-xl shadow-xl w-1/2 h-1/2 flex flex-col">
            <div className="flex flex-row justify-between">
              <div className="flex flex-col justify-center items-center w-full">
                <h2 className="text-2xl mb-4 font-bold text-emerald-900">
                  Welcome to Pillow & Pour! Login to continue{" "}
                </h2>
              </div>
              <span
                onClick={handleCloseLogin}
                className="cursor-pointer text-red-700 text-center rounded-full font-bold"
              >
                X
              </span>
            </div>
            <div className="flex flex-row justify-start items-center">
              <LoginForm />
            </div>
          </div>
        </div>
      )}
      {showSignup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
          <div className="bg-white p-6 rounded-xl shadow-xl w-1/2 h-1/2 flex flex-col">
            <div className="flex flex-row justify-between">
              <div className="flex flex-col justify-center items-center w-full">
                <h2 className="text-2xl mb-4 font-bold text-emerald-900 text-wrap text-justify">
                  Create an account to get started! Dive into the world of coffee and delight.
                </h2>
              </div>
              <span
                onClick={() => setShowSignup(false)}
                className="cursor-pointer text-red-700 text-center rounded-full font-bold"
              >
                X
              </span>
            </div>
            <div className="flex flex-row justify-start items-center">
              <SignupForm />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
