"use client";
import { useState, FormEvent, useEffect } from "react";
import Link from "next/link";

const Dashboard: React.FC = () => {
  const [questions, setQuestions] = useState<string[]>(Array(3).fill(""));
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sem, setSem] = useState("1");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forms, setForms] = useState<any[]>([]);
  const [selectedFormId, setSelectedFormId] = useState<number | null>(null);

  async function getForms() {
    try {
      const response = await fetch("/api/dashboard", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const error = await response.json();
        console.log("error", error.message);
        return;
      }

      const data = await response.json();
      setForms(data);
    } catch (error) {
      console.log("Fetch error:", error);
    }
  }

  useEffect(() => {
    getForms();
  }, []);

  const handleFormClick = (form: any) => {
    setSelectedFormId(form.id);
    setTitle(form.title);
    setDescription(form.description);
    setSem(form.sem.toString());
    setQuestions(form.questions || Array(3).fill(""));
  };

  const handleDelete = async (formId: number) => {
    try {
      const res = await fetch("/api/dashboard", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: formId })
      });

      if (!res.ok) {
        const error = await res.json();
        alert("Delete failed: " + error.message);
        return;
      }

      getForms();
    } catch (error) {
      console.log("Delete error:", error);
      alert("Delete failed!");
    }
  };

  const handleAddQuestion = () => {
    setQuestions((prev) => [...prev, ""]);
  };

  const handleChangeQuestion = (index: number, value: string) => {
    setQuestions((prev) => {
      const arr = [...prev];
      arr[index] = value;
      return arr;
    });
  };

  const handleDeleteQuestion = (index: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const isUpdate = selectedFormId !== null;

      console.log("Submitting:", {
        isUpdate,
        id: selectedFormId,
        title,
        sem,
        hasQuestions: questions.length
      });

      const response = await fetch("/api/dashboard", {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isUpdate && { id: selectedFormId }),
          title,
          description,
          sem,
          questions: questions.filter(q => q.trim() !== ""),
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.log("error : ", error.message);
        alert(error.message || "Something went wrong");
        return;
      }

      const data = await response.json();
      console.log(isUpdate ? "updated" : "created", data.message);

      setTitle("");
      setDescription("");
      setSem("1");
      setQuestions(Array(3).fill(""));
      setSelectedFormId(null);

      getForms();
    } catch (error) {
      console.error("err", error);
      alert("Failed to save form");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    setSem("1");
    setQuestions(Array(3).fill(""));
    setSelectedFormId(null);
  };

  return (
    <div className="flex">
      <div className="min-h-screen w-380 overflow-hidden bg-blue-50 flex flex-col">
        <header className="flex items-center justify-between px-8 py-4 shadow-sm border-b border-gray-200 bg-blue-50">
          <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
          <div className="flex items-center gap-3">
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-medium border border-blue-600 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
            >
              Register
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6">
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-1">
                <div>
                  <h2 className="text-lg font-medium text-gray-800">Questions</h2>
                </div>
                <select
                  value={sem}
                  onChange={(e) => setSem(e.target.value)}
                  className="border px-2 py-1 rounded"
                  disabled={isSubmitting}
                >
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                  <option>6</option>
                  <option>7</option>
                  <option>8</option>
                </select>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-md"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Saving..."
                      : selectedFormId ? "Update Form" : "Submit Form"
                    }
                  </button>
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md"
                    disabled={isSubmitting}
                  >
                    Add Question
                  </button>
                  {selectedFormId && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-4 py-2 text-sm font-medium bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors disabled:opacity-50"
                    >
                      cencal
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">title</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-gray-100"
                    placeholder="Enter form title"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    value={description}
                    rows={2}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none disabled:bg-gray-100"
                    placeholder="Enter short description"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 max-h-[55vh] overflow-y-auto pr-1">
                {questions.map((q, index) => (
                  <div key={index} className="flex flex-col gap-2 border border-gray-200 rounded-lg p-3 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">
                        Question {index + 1}
                      </label>
                      <button
                        type="button"
                        onClick={() => handleDeleteQuestion(index)}
                        className="text-xs px-2 py-1 border border-red-500 text-red-500 rounded-md hover:bg-red-100 transition disabled:opacity-50"
                        disabled={questions.length === 1 || isSubmitting}
                      >
                        Delete
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={q}
                      onChange={(e) => handleChangeQuestion(index, e.target.value)}
                      className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none disabled:bg-gray-100"
                      placeholder={`Enter question ${index + 1}`}
                      disabled={isSubmitting}
                    />
                  </div>
                ))}
              </div>
            </form>
          </div>
        </main>
      </div>

      <div className="flex flex-col gap-10 pl-5 min-w-[350px]">
        <div className="pt-5">
          <h1 className="text-lg font-bold text-gray-800">list of all forms</h1>
        </div>
        <div className="space-y-3">
          {forms.length > 0 ? (
            forms.map((form) => (
              <div
                key={form.id}
                className={"p-4 bg-white flex gap-10 justify-between rounded-lg cursor-pointer border-2 "}
                onClick={() => handleFormClick(form)}
              >
                <div>
                  <h2 className="font-semibold text-gray-800">{form.title}</h2>
                  <p className="text-sm text-gray-500 mt-1">sem = {form.sem}</p>                
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(form.id);
                  }}
                  className="bg-blue-500 px-4 py-2 hover:bg-blue-600 cursor-pointer rounded text-white"
                >
                  Ddelet
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-500 p-8 text-center">forms are coming...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
