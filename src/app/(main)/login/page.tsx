"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

interface Student {
  email: string;
  password: string;
}

const page = () => {
  const [formData, setFormData] = useState<Student>({
    email: "",
    password: "",
  });
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error(error.message || "Failed to submit form");
        return;
      }

      const data = await response.json();

      if (data.role == "ADMIN") {
        router.push("/dashboard");
      }

      if (data.role == "STUDENT") {
        router.push("/student");
      }

      if (data.role == "TEACHER") {
        router.push("/teacher");
      }

      if (data.role == "PRINCIPLE") {
        router.push("/principal");
      }
      console.log("Login API success:", data.message);
    } catch (err) {
      console.error("Something went wrong:", err);
    }
  };

  return (
    <main className="min-h-screen bg-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="w-full max-w-md bg-white/80 rounded-3xl border p-10 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl pb-10 md:text-5xl font-black bg-blue-600 to-pink-500 bg-clip-text text-transparent">
            Welcome to login page
          </h1>
        </div>

        <form
          className="space-y-6"
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700 tracking-wide">
              Email Address
            </label>
            <input
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-lg placeholder-gray-500  shadow-sm hover:shadow-md"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700 tracking-wide">
              Password
            </label>
            <input
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              type="password"
              placeholder="Enter your password"
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-lg placeholder-gray-500 shadow-sm hover:shadow-md"
              required
            />
          </div>

          <button className="w-full py-5 px-8 bg-blue-600 rounded-2xl flex items-center justify-center space-x-2 group">
            <span>Sign In</span>
          </button>
        </form>
      </div>
    </main>
  );
};

export default page;
