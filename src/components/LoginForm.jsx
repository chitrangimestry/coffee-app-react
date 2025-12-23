import React from "react";
import Email from 'lucide-react'

function LoginForm() {
  return (
    <form className="flex flex-col w-full h-full justify-center items-center mt-4">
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
        <div className="flex flex-col w-full gap-4">
            <label
            htmlFor="email"
            className="text-lg font-semibold text-emerald-800"
            >
            Password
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

export default LoginForm;
