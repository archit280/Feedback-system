// "use client";

// import { useState } from "react";

// const Page = () => {
//   const [semester, setSemester] = useState<number | null>(null);
//   const [forms, setForms] = useState<any[]>([]);
//   const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [answers, setAnswers] = useState<any[]>([])
//   // const [answer, setAnswer] = useState<any[]>([])


//   const handleSemesterClick = async (sem: number) => {
//     setSemester(sem);

//     const res = await fetch(`/api/principal/formname?semester=${sem}`);
//     const data = await res.json();
//     setForms(data.forms);
//   };

//   const handleFormClick = async (formId: number) => {
//     setSelectedFormId(formId);

//     const res = await fetch(`/api/principal/questions?formId=${formId}`);
//     const data = await res.json();
//     setQuestions(data[0].questions);
//     // setSelectedFormId(data[0].id)

//     console.log(data[0].id)

//     console.log(data[0].questions)
//   };

//   const handleQuestionClick = async () => {
//     // setSelectedFormId(formId);
//     console.log("selectedFormId", selectedFormId)

//     const res = await fetch(`/api/principal/answers?formId=${selectedFormId}`);
//     const data = await res.json();
//     console.log("data", data.length)
//     for (let i = 0; i < data.length; i++) {
//       console.log(data[i].answers[0])
//       answers.push(data[i].answers[0])
//     }
//   }
//   // console.log(answers)

//   return (
//     <main className="text-center w-full">
//       <h1 className="pt-5 text-3xl font-bold">Hello principal welcome back</h1>

//       <div className="pt-5 flex gap-5">
//         <div className="w-1/4 bg-blue-400 flex flex-col gap-5 items-center">
//           <h1>All Semesters</h1>
//           {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
//             <button
//               key={n}
//               onClick={() => handleSemesterClick(n)}
//               className="h-10 w-80 bg-red-500 cursor-pointer"
//             >
//               Semester {n}
//             </button>
//           ))}
//         </div>

//         <div className="w-1/4 flex flex-col h-200 gap-5">
//           <h1>Forms of Semester {semester}</h1>

//           {forms.length === 0 && <p>No forms found.</p>}

//           {forms.map((f) => (
//             <li
//               key={f.id}
//               onClick={() => handleFormClick(f.id)}
//               className="list-none bg-gray-200 p-2 cursor-pointer"
//             >
//               {f.title}
//             </li>
//           ))}
//         </div>

//         <div className="w-1/4 h-200">
//           <h1>Questions of form {selectedFormId}</h1>

//           {questions.map((q) => (
//             <li key={q.id} onClick={() => handleQuestionClick()} className="bg-red-100 list-none h-10 p-2 mt-5 cursor-pointer">{q}</li>
//           ))}
//         </div>

//         <div className="w-1/4 h-200 bg-gray-200 flex flex-col gap-5">
//           <h1>answers of question</h1>
//           {answers.map((a) => (
//             <li className="list-none bg-blue-200 p-2 cursor-pointer"
//             >{a}</li>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Page;

"use client";

import { useState } from "react";

const Page = () => {
  const [semester, setSemester] = useState<number>();
  const [forms, setForms] = useState<any[]>([]);
  const [selectedFormId, setSelectedFormId] = useState<number>()
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleSemesterClick = async (sem: number) => {
    setSemester(sem);

    const res = await fetch(`/api/principal/formname?semester=${sem}`);
    const data = await res.json();

    setForms(data.forms ?? []);
    setQuestions([]);
    setAnswers([]);
  };

  const handleFormClick = async (formId: number) => {
    setSelectedFormId(formId);

    const res = await fetch(`/api/principal/questions?formId=${formId}`);
    const data = await res.json();

    setQuestions(data[0].questions);
  };

  const handleQuestionClick = async (questionIndex: number) => {

    const res = await fetch(`/api/principal/answers?formId=${selectedFormId}`);
    const data = await res.json();

    console.log(data)

    let selectedAnswer: any[] = [];

    for (let i = 0; i < data.length; i++) {
      selectedAnswer.push(data[i].answers[questionIndex]);
    }
    setAnswers(selectedAnswer);
  };

  return (
    <main className="text-center w-full">
      <h1 className="pt-5 text-3xl font-bold">hello principal, wellcomeback</h1>

      <div className="pt-5 flex gap-5">

        <div className="w-1/4 h-200 bg-blue-400 flex flex-col gap-5 items-center">
          <h1>all Semestars</h1>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              onClick={() => handleSemesterClick(n)}
              className="h-10 w-80 bg-red-500 cursor-pointer"
            >
              semestar {n}
            </button>
          ))}
        </div>

        <div className="w-1/4 h-200 flex flex-col gap-5">
          <h1>forms of semestar {semester}</h1>
          {forms.map((f) => (
            <li
              key={f.id}
              onClick={() => handleFormClick(f.id)}
              className="list-none bg-gray-200 p-2 cursor-pointer"
            >
              {f.title}
            </li>
          ))}
        </div>

        <div className="w-1/4 h-200">
          <h1>question of form</h1>
          {questions.map((q, index) => (
            <li
              key={index}
              onClick={() => handleQuestionClick(index)}
              className="bg-red-100 list-none h-10 p-2 mt-5 cursor-pointer"
            >
              {q}
            </li>
          ))}
        </div>

        <div className="w-1/4 bg-gray-200 p-5">
          <h1>answers of qoestions</h1>
          {answers.map((a, i) => (
            <div key={i} className="mt-3 bg-blue-200 p-2 rounded">
              {a}
            </div>
          ))}
        </div>

      </div>
    </main>
  );
};

export default Page;

