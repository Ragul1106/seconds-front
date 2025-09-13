import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { getLoginContent, signupUser, loginUser } from "../api/api"; 

export default function LoginPage() {
  const [content, setContent] = useState(null);
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

 
  useEffect(() => {
    getLoginContent()
      .then((res) => setContent(res.data))
      .catch(() => toast.error("Failed to load content"));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validateSignup = () => {
    if (!formData.username.trim()) {
      toast.error("Username is required");
      return false;
    }
    if (!/^[A-Za-z0-9_]+$/.test(formData.username)) {
      toast.error("Username can only contain letters, numbers, and underscores");
      return false;
    }
    if (!formData.email.trim()) {
      toast.error("Email is required");
      return false;
    }
    if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email)
    ) {
      toast.error("Invalid email format");
      return false;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "signup") {
      if (!validateSignup()) return;

      signupUser(formData)
        .then(() => {
          toast.success(
            `Registered! Confirmation email sent to ${formData.email}`
          );
          setFormData({
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          setMode("login");
        })
        .catch((err) => {
          toast.error(err.response?.data?.error || "Signup failed");
        });
    } else {
      // LOGIN
      loginUser({
        username: formData.username,
        password: formData.password,
      })
        .then((res) => {
          if (res.data.success) {
            toast.success("Login successful!");

            // 🔹 Save token if returned
            if (res.data.token) {
              localStorage.setItem("token", res.data.token);
            }

            setTimeout(() => {
              navigate("/");
            }, 1000);
          } else {
            toast.error("User not registered! Switching to signup...");
            setMode("signup");
          }
        })
        .catch((err) => {
          toast.error(err.response?.data?.error || "Login failed. Try again.");
        });
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <ToastContainer position="top-center" />
      {/* Left Image */}
      <div className="w-full mt-3 md:w-1/2 p-5 flex items-center justify-center">
        {content && (
          <img
            src={content.image}
            alt="Login visual"
            className="object-cover lg:h-[75%] lg:w-[75%] bg-[#07435C] lg:p-4 rounded-4xl"
          />
        )}
      </div>

      {/* Right Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6">
        <h2 className="text-2xl font-bold text-center text-sky-900 mb-6">
          {mode === "login"
            ? content
              ? content.title
              : "Log in"
            : "Sign Up"}
        </h2>

        <form
          className="w-full md:w-[80%] flex flex-col justify-between overflow-y-auto max-h-[90vh]"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="username"
              className="text-sky-900 mb-2 font-medium text-xl"
            >
              User Name
            </label>
            <input
              id="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              className="mb-4 w-full px-4 py-3 rounded-full bg-sky-900 text-white focus:outline-none"
            />

            {mode === "signup" && (
              <>
                <label
                  htmlFor="email"
                  className="text-sky-900 mb-2 font-medium text-xl"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mb-4 w-full px-4 py-3 rounded-full bg-sky-900 text-white focus:outline-none"
                />
              </>
            )}

            <label
              htmlFor="password"
              className="text-sky-900 mb-2 font-medium text-xl"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="mb-2 w-full px-4 py-3 rounded-full bg-sky-900 text-white focus:outline-none"
            />

            {mode === "signup" && (
              <>
                <label
                  htmlFor="confirmPassword"
                  className="text-sky-900 mb-2 font-medium text-xl"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="mb-8 w-full px-4 py-3 rounded-full bg-sky-900 text-white focus:outline-none"
                />
              </>
            )}
          </div>

          <div className="mt-4">
            <p className="mb-4 text-sky-900">
              {mode === "login" ? (
                <>
                  Don’t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="font-bold cursor-pointer hover:underline"
                  >
                    Create one
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="font-bold cursor-pointer hover:underline"
                  >
                    Log in
                  </button>
                </>
              )}
            </p>

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#07435C] text-white font-bold py-3 rounded-full"
            >
              {mode === "login" ? "Log in" : "Sign Up"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
