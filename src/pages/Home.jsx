import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightToBracket,
  faBook,
  faHome,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import videoSrc from "../assets/images/homepage.mp4";
import coffeeCup from "../assets/images/coffeecup.jpg";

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
    <>
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row items-center justify-between bg-[#fafafa] h-20 shadow-lg shadow-stone-300 rounded-b-2xl w-full">
          <NavLink className="text-xl text-emerald-900 m-4 font-bold" to="/">
            Pillow & Pour
          </NavLink>
          <div className="flex flex-row items-center justify-between gap-8">
            <NavLink to="/">
              <div className="flex flex-row items-center justify-center gap-2">
                <FontAwesomeIcon
                  icon={faHome}
                  className=" text-emerald-700 hover:text-emerald-950"
                />
                <p className=" hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4 font-semibold text-emerald-700">
                  Home
                </p>
              </div>
            </NavLink>
            <NavLink to="/menu">
              <div className="flex flex-row items-center justify-center gap-2">
                {" "}
                <FontAwesomeIcon
                  icon={faBook}
                  className=" text-emerald-700 hover:text-emerald-950"
                />
                <p className=" hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4 font-semibold text-emerald-700">
                  Menu
                </p>
              </div>
            </NavLink>
            <NavLink to="/about">
              <div className="flex flex-row items-center justify-center gap-2">
                <FontAwesomeIcon
                  icon={faUser}
                  className=" text-emerald-700 hover:text-emerald-950"
                />
                <p className=" hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4 font-semibold text-emerald-700">
                  About Us
                </p>
              </div>
            </NavLink>
          </div>
          <div className=" flex flex-row items-center justify-center m-2 ">
            <FontAwesomeIcon
              icon={faArrowRightToBracket}
              className="mr-2 text-emerald-700 hover:text-emerald-950"
            />
            <NavLink
              to="/login"
              onClick={(e) => {
                e.preventDefault();
                handleOpenLogin();
              }}
            >
              <p className="mr-2 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4 font-semibold text-emerald-700">
                Login{" "}
              </p>
            </NavLink>
            <span className="mr-2"> / </span>
            <NavLink
              to="/signup"
              onClick={(e) => {
                e.preventDefault();
                setShowSignup(true);
              }}
            >
              <p className="mr-2 hover:text-emerald-900 hover:font-bold hover:underline hover:underline-offset-4 font-semibold text-emerald-700">
                Sign Up
              </p>
            </NavLink>
          </div>
        </div>

        {visible && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="relative bg-white p-6 rounded-xl shadow-xl w-140 h-1/2 flex flex-col">
              <span
                onClick={handleCloseLogin}
                className="absolute -top-3 -right-3
                   bg-white rounded-full p-2
                   shadow-md cursor-pointer"
              >
                <FontAwesomeIcon
                  icon={faXmark}
                  className="text-red-600 text-lg"
                />
              </span>
              <div className="flex flex-row justify-between">
                <div className="flex flex-col justify-center items-center w-full">
                  <h2 className="text-xl mb-4 font-bold text-emerald-900">
                    Welcome to Pillow & Pour! Login to continue
                  </h2>
                </div>
              </div>
              <div className="flex flex-row justify-start items-center">
                <LoginForm />
              </div>
            </div>
          </div>
        )}
        {showSignup && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="relative bg-white p-6 rounded-xl shadow-xl w-140 h-1/2 flex flex-col">
              <span
                onClick={() => setShowSignup(false)}
                className="absolute -top-3 -right-3
                   bg-white rounded-full p-2
                   shadow-md cursor-pointer"
              >
                <FontAwesomeIcon
                  icon={faXmark}
                  className="text-red-600 text-lg"
                />
              </span>
              <div className="flex flex-row justify-between">
                <div className="flex flex-col justify-center items-center w-full">
                  <h2 className="text-xl mb-4 font-bold text-emerald-900 text-wrap">
                    Create an account to get started! Dive into the world of
                    coffee and delight.
                  </h2>
                </div>
              </div>
              <div className="flex flex-row justify-start items-center">
                <SignupForm />
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="w-full h-100 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-100 object-cover"
        >
          <source src={videoSrc} type="video/mp4" className="object-cover" />
        </video>
      </div>

      <div className="flex flex-col w-full justify-center items-center text-emerald-900 text-2xl font-bold">
        <div className="w-full justify-center items-center text-center mt-8 mb-4">
          Buy our signature coffee
        </div>
        <div className="flex flex-row w-full justify-center items-center mb-8 gap-8">
          <div className="flex flex-col justify-center items-center bg-amber-200 gap-4 w-full">
            <div className="flex flex-col justify-center items-center mt-4 bg-white p-4 rounded-lg shadow-lg shadow-stone-300">
              <img
                src={coffeeCup}
                width={240}
                height={240}
                alt="Latte art "
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
