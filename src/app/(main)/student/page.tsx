"use client";
import { FormEvent, useEffect, useState } from "react";

export default function Page() {
  const [formList, setFormList] = useState<any[]>([]);
  const [selectedForm, setSelectedForm] = useState<any>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [not, setNot] = useState<string>("");

  async function loadForms() {
    const res = await fetch("/api/student/formname", { cache: "no-store" });
    const data = await res.json();
    setFormList(data);
  }

  useEffect(() => {
    loadForms();
  }, []);
  async function loadQuestions(id: number) {
    const res = await fetch(`/api/student/question?id=${id}`, {
      cache: "no-store",
    });
    const data = await res.json();
    console.log("API response:", data);

    if (data.message == "already submitted form") {
      setNot("You have already submitted this form!");
      setAnswers([]);
      setSelectedForm(null);
      return;
    }

    setSelectedForm(data);
    if (data.questions) {
      setAnswers(new Array(data.questions.length).fill(""));
    }
    setNot("");
  }

  function updateAnswer(index: number, value: string) {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedForm) return;

    try {
      const response = await fetch("/api/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId: selectedForm.id,
          answers,
        }),
      });

      const data = await response.json();
      console.log(data);

      if (data.message) {
        setNot(data.message);
        setSelectedForm(null);
        setAnswers([]);
      }
    } catch (error) {
      console.log(error);
      setNot("Something went wrong!");
    }
  };


  return (
    <main className="flex">
      <div className="w-1/4 bg-blue-300 h-screen p-4">
        <h2 className="font-bold text-lg mb-4">Total Feedback Forms</h2>
        <ul className="space-y-3 flex flex-col gap-5">
          {formList.map((form: any) => (
            <button
              key={form.id}
              className="font-medium bg-white px-3 py-2 rounded shadow hover:bg-blue-100 text-left"
              onClick={() => loadQuestions(form.id)}
            >
              {form.title}
            </button>
          ))}
        </ul>
      </div>

      <div className="text-black bg-white p-6 w-full">
        <h1 className="text-xl font-bold mb-4">Questions of Feedback Form</h1>

        {not && (
          <h1>
            {not}</h1>

        )}

        {selectedForm ? (
          <form onSubmit={handleSubmit}>
            <h2 className="text-lg font-semibold mb-3">{selectedForm.title}</h2>

            {selectedForm.questions?.map((q: string, index: number) => (
              <div key={index} className="mb-4">
                <p className="font-medium mb-2">Question {index + 1}: {q}</p>
                <textarea
                  className="border w-full p-2 mt-1 rounded focus:ring focus:ring-blue-200 outline-none"
                  placeholder="Enter your answer..."
                  value={answers[index] || ""}
                  onChange={(e) => updateAnswer(index, e.target.value)}
                  rows={3}
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Submit Answers
            </button>
          </form>
        ) : !not ? (
          <p className="text-gray-500 text-center py-8">Select a form to view questions.</p>
        ) : null}
      </div>
    </main>
  );
}
