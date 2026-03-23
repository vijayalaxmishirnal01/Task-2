"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, pass);

      // Role logic (simple)
      if (email === "admin@gmail.com") {
        router.push("/dashboard");
      } else {
        router.push("/employee");
      }

    } catch (error) {
      alert("Invalid Login ❌");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-500 to-red-500">
      
      <form
        onSubmit={login}
        className="bg-white p-8 rounded-2xl shadow-2xl w-80 flex flex-col gap-4"
      >
        <h2 className="text-2xl text-center text-purple-700">
          Employee Management System
        </h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPass(e.target.value)}
          className="p-2 border rounded-lg"
        />

        <button className="bg-purple-600 text-white py-2 rounded-lg">
          Login
        </button>
      </form>
    </div>
  );
}