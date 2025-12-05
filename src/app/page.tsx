import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg--white to-purple-50 flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-8 max-w-2xl mx-auto">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hello, Welcome to
          </h1>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 drop-shadow-lg">
            Feedback System
          </h2>

        </div>
        
        <button className="group relative px-12 py-6 bg-blue-600  text-xl font-bold text-white rounded-2xl shadow-2xl  overflow-hidden">
          <span className="absolute inset-0 bg-white/20 " />
          <span className="relative z-10"><Link href={"/login"}>Go Login →</Link></span>
        </button>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-gray-500">
        Student Feedback Management System
      </div>
    </main>
  );
}
