import {
  FaCode,
  FaLaptopCode,
  FaUserGraduate,
  FaPython,
  FaShieldAlt,
  FaRobot
} from "react-icons/fa";

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute w-96 h-96 bg-blue-500 opacity-20 blur-3xl rounded-full top-10 left-10"></div>

      <div className="absolute w-80 h-80 bg-purple-500 opacity-20 blur-3xl rounded-full bottom-10 right-10"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-6 bg-black/80 backdrop-blur-md border-b border-gray-800">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-500">
          TechVerse
        </h1>

        {/* Navigation */}
        <div className="hidden md:flex gap-8 text-lg">

          <a href="#home" className="hover:text-blue-400 transition">
            Home
          </a>

          <a href="#courses" className="hover:text-blue-400 transition">
            Courses
          </a>

          <a href="#services" className="hover:text-blue-400 transition">
            Services
          </a>

          <a href="#about" className="hover:text-blue-400 transition">
            About
          </a>

          <a href="#contact" className="hover:text-blue-400 transition">
            Contact
          </a>

        </div>

        {/* Button */}
        <button className="bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600 transition">

          Get Started

        </button>

      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative z-10 flex flex-col justify-center items-center text-center min-h-screen px-6 pt-32"
      >

        <h1 className="text-6xl md:text-8xl font-bold text-blue-500 leading-tight">

          TechVerse

        </h1>

        <p className="mt-6 text-2xl md:text-3xl text-gray-300">

          Learn. Build. Innovate.

        </p>

        <p className="mt-4 text-gray-400 text-lg max-w-2xl">

          Online Tech Academy and IT Solutions Platform helping students and startups build the future through technology.

        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <button
            className="bg-blue-500 px-8 py-3 rounded-xl hover:bg-blue-600 transition text-lg"
            onClick={() =>
              window.open("https://docs.google.com/forms/d/e/1FAIpQLSfVNQYSONNxVACzbBDTe25_CvPJE-V90jHt3iMzddC29kBKsA/viewform?usp=header")
            }
          >

            Explore Courses

          </button>

          <button
            className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-black transition text-lg"
            onClick={() =>
              window.open("https://docs.google.com/forms/d/e/1FAIpQLSfVNQYSONNxVACzbBDTe25_CvPJE-V90jHt3iMzddC29kBKsA/viewform?usp=header")
            }
          >

            Join Workshop

          </button>

        </div>

      </section>

      {/* Services Section */}
      <section
        id="services"
        className="relative z-10 bg-gray-100 text-black py-24 px-10"
      >

        <h2 className="text-5xl font-bold text-center mb-16">

          Our Services

        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {/* Card 1 */}
          <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition duration-300">

            <div className="text-blue-500 text-5xl mb-5">
              <FaCode />
            </div>

            <h3 className="text-3xl font-bold mb-4 text-blue-500">

              Tech Courses

            </h3>

            <p className="text-gray-700 text-lg">

              Learn Python, MERN Stack, AI, Cybersecurity and modern technologies with practical projects.

            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition duration-300">

            <div className="text-blue-500 text-5xl mb-5">
              <FaLaptopCode />
            </div>

            <h3 className="text-3xl font-bold mb-4 text-blue-500">

              IT Services

            </h3>

            <p className="text-gray-700 text-lg">

              Website development, AI solutions, UI/UX design and software development services.

            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition duration-300">

            <div className="text-blue-500 text-5xl mb-5">
              <FaUserGraduate />
            </div>

            <h3 className="text-3xl font-bold mb-4 text-blue-500">

              Internships

            </h3>

            <p className="text-gray-700 text-lg">

              Real-world internships and live project experience for students and fresh graduates.

            </p>

          </div>

        </div>

      </section>

      {/* Courses Section */}
      <section
        id="courses"
        className="relative z-10 bg-black text-white py-24 px-10"
      >

        <h2 className="text-5xl font-bold text-center mb-16 text-blue-500">

          Popular Courses

        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {/* Python */}
          <div className="border border-gray-700 p-8 rounded-3xl hover:bg-gray-900 transition">

            <div className="text-blue-500 text-4xl mb-5">
              <FaPython />
            </div>

            <h3 className="text-3xl font-bold mb-4">

              Python

            </h3>

            <p className="text-gray-400">

              Beginner to Advanced Python Programming

            </p>

          </div>

          {/* MERN */}
          <div className="border border-gray-700 p-8 rounded-3xl hover:bg-gray-900 transition">

            <div className="text-blue-500 text-4xl mb-5">
              <FaLaptopCode />
            </div>

            <h3 className="text-3xl font-bold mb-4">

              MERN Stack

            </h3>

            <p className="text-gray-400">

              Full Stack Web Development Course

            </p>

          </div>

          {/* AI */}
          <div className="border border-gray-700 p-8 rounded-3xl hover:bg-gray-900 transition">

            <div className="text-blue-500 text-4xl mb-5">
              <FaRobot />
            </div>

            <h3 className="text-3xl font-bold mb-4">

              Artificial Intelligence

            </h3>

            <p className="text-gray-400">

              AI Tools and Machine Learning Basics

            </p>

          </div>

          {/* Cybersecurity */}
          <div className="border border-gray-700 p-8 rounded-3xl hover:bg-gray-900 transition">

            <div className="text-blue-500 text-4xl mb-5">
              <FaShieldAlt />
            </div>

            <h3 className="text-3xl font-bold mb-4">

              Cybersecurity

            </h3>

            <p className="text-gray-400">

              Ethical Hacking and Security Training

            </p>

          </div>

        </div>

      </section>

      {/* About Section */}
      <section
        id="about"
        className="bg-gray-100 text-black py-24 px-10 text-center"
      >

        <h2 className="text-5xl font-bold mb-8 text-blue-500">

          About TechVerse

        </h2>

        <p className="text-gray-700 max-w-4xl mx-auto text-lg leading-8">

          TechVerse is an online technology learning platform and IT solutions startup focused on empowering students through practical learning, workshops, internships and real-world projects.

        </p>

      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-10 bg-black text-white py-24 px-10 text-center"
      >

        <h2 className="text-5xl font-bold mb-8 text-blue-500">

          Contact TechVerse

        </h2>

        <p className="text-xl text-gray-400 mb-10">

          Start your learning journey with us today.

        </p>

        <button
          className="bg-blue-500 text-white px-8 py-4 rounded-2xl hover:bg-blue-600 transition text-lg"
          onClick={() =>
            window.open("https://docs.google.com/forms/d/e/1FAIpQLSfVNQYSONNxVACzbBDTe25_CvPJE-V90jHt3iMzddC29kBKsA/viewform?usp=header")
          }
        >

          Register Now

        </button>

      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-950 border-t border-gray-800 py-10 text-center">

        <h2 className="text-3xl font-bold text-blue-500">

          TechVerse

        </h2>

        <p className="mt-3 text-gray-400">

          Empowering Students Through Technology

        </p>

        <p className="mt-6 text-sm text-gray-600">

          © 2026 TechVerse. All Rights Reserved.

        </p>

      </footer>

    </div>
  );
}

export default App;