"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCookie } from 'cookies-next';


export default function RegisterPage() {
    const [role, setRole] = useState("STUDENT");
    const [sem, setSem] = useState("");
    const [userRole, setuserRole] = useState<string>();

    useEffect(() => {
        const cookieRole = getCookie("role");
        setuserRole(String(cookieRole));
    });

    // console.log("userRole", userRole);

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const formData = {
            fullname: e.target.fullname.value,
            email: e.target.email.value,
            password: e.target.password.value,
            role,
            sem: role === "STUDENT" ? sem : null,
        };

        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const data = await res.json();
        console.log(data.message);
    };

    return (
        <div>
            <div className="bg-[#EEF5FF]">
                <Link href={"/dashboard"}>
                    <button className="h-10 w-50 bg-blue-600 rounded-2xl">back to dashboard</button>
                </Link>
            </div>
            <div className="min-h-screen bg-[#EEF5FF] flex items-center justify-center p-4">
                <div className="bg-white w-full max-w-xl rounded-xl shadow-md p-8 border">

                    <h1 className="text-2xl font-semibold text-gray-800">Register</h1>
                    <p className="text-gray-500 text-sm mb-6">
                        Create account for students, teachers or principal.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                name="fullname"
                                className="mt-1 w-full p-3 border rounded-lg focus:ring focus:ring-blue-200 outline-none"
                                placeholder="Enter full name"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">Email</label>
                            <input
                                name="email"
                                type="email"
                                className="mt-1 w-full p-3 border rounded-lg focus:ring focus:ring-blue-200 outline-none"
                                placeholder="Enter email"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">Password</label>
                            <input
                                name="password"
                                type="password"
                                className="mt-1 w-full p-3 border rounded-lg focus:ring focus:ring-blue-200 outline-none"
                                placeholder="Enter password"
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">Role</label>
                            <select
                                value={role}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                    setRole(e.target.value);
                                }}
                                className="mt-1 w-full p-3 border rounded-lg focus:ring focus:ring-blue-200 outline-none"
                            >
                                {userRole === "TEACHER" ? (
                                    <option value="STUDENT">Student</option>
                                ) : userRole === "ADMIN" ? (
                                    <>
                                        <option value="TEACHER">Teacher</option>
                                        <option value="PRINCIPLE">Principal</option>
                                    </>
                                ) : (
                                    <></>
                                )}
                            </select>
                        </div>

                        {role === "STUDENT" && (
                            <div>
                                <label className="text-sm font-medium text-gray-700">Semester</label>
                                <input
                                    value={sem}
                                    onChange={(e) => setSem(e.target.value)}
                                    className="mt-1 w-full p-3 border rounded-lg focus:ring focus:ring-blue-200 outline-none"
                                    placeholder="Enter semester"
                                    required
                                />
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-medium"
                        >
                            Register
                        </button>
                    </form>

                </div>
            </div>
        </div>
    );
}
