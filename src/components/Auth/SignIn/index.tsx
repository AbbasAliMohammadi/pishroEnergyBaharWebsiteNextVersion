"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import SocialSignIn from "../SocialSignIn";
import Logo from "@/components/Layout/Header/Logo";
import Loader from "@/components/Common/Loader";

const Signin = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({
    email: "",
    password: "",
    general: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const validateForm = () => {
    const { email, password } = loginData;
    const newErrors: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) newErrors.email = "Email is required.";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email address.";

    if (!password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  // First validate client side
    if (!validateForm()) {
       return;
    }

  setLoading(true);
  setErrors({ email: "", password: "", general: "" });

  const formData = new FormData(e.currentTarget);
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const res = await signIn("credentials", {
    email:email,
    password:password,
    redirect: false
  });
  setLoading(false);

  if (res?.error) {
    setErrors((prev) => ({
      ...prev,
      general: res?.error || "Invalid credentials",
    }));
    setLoading(false);
  } else {
    router.push("/adminDashboard"); 
  }
};

  

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white shadow-md rounded-xl">
      <div className="text-center mb-6">
        <Logo />
      </div>

      <div className="relative my-8 text-center">
        <hr className="absolute left-0 top-3 w-[40%] border-t border-gray-200" />
        <span className="relative z-10 bg-white px-4 text-sm text-gray-500">OR</span>
        <hr className="absolute right-0 top-3 w-[40%] border-t border-gray-200" />
      </div>

      {errors.general && (
        <p className="text-sm text-red-600 text-center mb-4">{errors.general}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
  <div>
    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
      Email
    </label>
    <input
      type="email"
      name="email"
      value={loginData.email}
      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
    {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
  </div>

  <div>
    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
      Password
    </label>
    <input
      type="password"
      name="password"
      value={loginData.password}
      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
    {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password}</p>}
  </div>


  <button
    type="submit"
    disabled={loading}
    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
  >
    {loading ? <Loader /> : "Sign In"}
  </button>
</form>

      <div className="mt-6 flex justify-between items-center text-sm text-gray-600">
        <Link href="/forgot-password" className="hover:text-blue-600">
          Forgot Password?
        </Link>
        <span>
          Not a member?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </span>
      </div>
    </div>
  );
};

export default Signin;
