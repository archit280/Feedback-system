"use client";

import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [semester, setSemester] = useState<any>(null);
  const [forms, setForms] = useState<any>([]);
  const [students, setStudents] = useState<any>([]);

  const handleSemesterClick = async (semId: Number) => {
    setSemester(semId);
    setStudents([]);

    const res = await fetch(`/api/teacher/formname?semester=${semId}`);
    const data = await res.json();
    setForms(data.forms);
  };

  const handleFormClick = async (formId: Number) => {
    const res = await fetch(`/api/teacher/students?formId=${formId}`);
    const data = await res.json();
    setStudents(data.students);
  };

  return (
    <main className="flex justify-between flex-col h-screen overflow-hidden">
      <div className="flex justify-between pt-5 pb-5">
        <h1>wellcome to teacher dashboar</h1>
        <Link href={"/register"}>
          <button className="bg-blue-600 h-10 w-40 rounded-2xl">register</button></Link>
      </div>
      <div className="flex">
        <div className="h-screen bg-blue-200 gap-5 items-center flex flex-col w-1/3">
          <h1 className="mt-5 text-xl font-bold">all sems</h1>

          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              onClick={() => handleSemesterClick(n)}
              className="h-10 w-80 bg-red-500 text-white cursor-pointer"
            >
              semestar {n}
            </button>
          ))}
        </div>

        <div className="h-screen w-1/3 text-center flex flex-col gap-5 mt-5">
          <h1 className="text-xl font-bold">
            Forms of Semester {semester}
          </h1>

          {forms.length === 0 && <p>No forms found.</p>}

          {forms.map((f: any) => (
            <li
              key={f.id}
              onClick={() => handleFormClick(f.id)}
              className="list-none bg-gray-200 p-2 cursor-pointer"
            >
              {f.title}
            </li>
          ))}
        </div>

        <div className="h-screen bg-blue-200 w-1/3 text-center flex flex-col gap-5 ">
          <h1 className="text-xl font-bold mt-5">Students Who Submitted</h1>

          {students.length === 0 && <p>No students.</p>}

          {students.map((s: any) => (
            <li key={s.id} className="list-none p-2">
              {s.fullname}
            </li>
          ))}
        </div>
      </div>
    </main>
  );
}
