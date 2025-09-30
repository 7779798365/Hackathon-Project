export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 text-white">
      {/* Navbar */}
      <header className="w-full backdrop-blur-sm bg-black/20">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
          <h1 className="text-2xl font-bold text-white">EduMentor</h1>
          <nav className="space-x-6 text-sm sm:text-base">
            <a href="/courses" className="hover:text-indigo-300 font-medium">Courses</a>
            <a href="/dashboard" className="hover:text-indigo-300 font-medium">Dashboard</a>
            <a href="/signup" className="inline-block px-4 py-2 bg-indigo-500 rounded-lg hover:bg-indigo-400 transition">Sign Up</a>
            <a href="/login" className="inline-block px-4 py-2 border border-indigo-400 rounded-lg hover:bg-indigo-600 transition">Log In</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between flex-1 max-w-6xl mx-auto px-4 py-12">
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
            Learn Smarter with <span className="text-yellow-300">AI-Powered</span> Education
          </h2>
          <p className="mt-4 text-lg text-gray-200">
            Access courses, track your progress, and boost your skills using EduMentor’s powerful tools.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 justify-center md:justify-start">
            <a href="/signup" className="px-6 py-3 bg-yellow-400 text-indigo-900 font-semibold rounded-lg shadow hover:bg-yellow-300 transition">
              Get Started
            </a>
            <a href="/courses" className="px-6 py-3 border border-yellow-300 text-yellow-300 font-semibold rounded-lg hover:bg-yellow-400 hover:text-indigo-900 transition">
              Browse Courses
            </a>
          </div>
        </div>

        {/* Illustration */}
        <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
          <img
            src="https://undraw.co/api/illustrations/education"
            alt="Learning illustration"
            className="w-72 md:w-[26rem] drop-shadow-2xl rounded-xl"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-sm py-4 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} EduMentor — Built for National Agentic AI Hackathon
      </footer>
    </main>
  );
}

