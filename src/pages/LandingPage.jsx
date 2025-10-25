// src/pages/LandingPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTasks, FaComments, FaProjectDiagram, FaFileAlt, FaUsers } from "react-icons/fa";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-slate-800 font-inter flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center py-6 px-10 bg-white/60 backdrop-blur-md shadow-sm">
        <h1 className="text-2xl font-bold text-blue-700">RemoteCollab</h1>
        <nav className="flex items-center gap-6 text-slate-600 font-medium">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
          <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Login</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-10 lg:px-20 py-16 md:py-24 gap-10">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 mb-4">
            Collaborate. Create. Communicate.
          </h1>
          <p className="text-lg text-slate-600 mb-6">
            RemoteCollab brings your team together with real-time tasks, chat, documents, and whiteboard — everything you need in one workspace.
          </p>
          <div className="flex gap-4">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
            <a
              href="#features"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg text-lg hover:bg-blue-50 transition"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 flex justify-center"
        >
          <img
            src="https://cdn.dribbble.com/userupload/8488873/file/original-42f8fd8bcdc84fbe.png?resize=1200x900"
            alt="Collaboration Illustration"
            className="max-w-full md:max-w-lg rounded-2xl shadow-lg"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-10 lg:px-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
          Powerful Tools for Your Team
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <FeatureCard
            icon={<FaTasks className="text-blue-600 text-3xl" />}
            title="Task Management"
            desc="Organize your workflow with easy drag-and-drop task boards."
            img="https://cdn.dribbble.com/userupload/8377915/file/original-4e4e22b0b4971c0b7b50f6b929e37263.png?resize=800x600"
          />
          <FeatureCard
            icon={<FaComments className="text-green-600 text-3xl" />}
            title="Team Chat"
            desc="Stay connected with real-time messaging and file sharing."
            img="https://cdn.dribbble.com/userupload/8596953/file/original-1f70473e9b9dfad5dc6bca5a74d5937f.png?resize=800x600"
          />
          <FeatureCard
            icon={<FaProjectDiagram className="text-yellow-600 text-3xl" />}
            title="Project Planning"
            desc="Visualize your projects with timelines and goals."
            img="https://cdn.dribbble.com/userupload/8614219/file/original-3ec270c6bfcf5cc5c246b3fba780ce4b.png?resize=800x600"
          />
          <FeatureCard
            icon={<FaFileAlt className="text-purple-600 text-3xl" />}
            title="Docs Editor"
            desc="Collaborate on documents in real-time with your team."
            img="https://cdn.dribbble.com/userupload/8634479/file/original-f2545f2d07ce6cb2b5a2f8a693373615.png?resize=800x600"
          />
          <FeatureCard
            icon={<FaUsers className="text-pink-600 text-3xl" />}
            title="Whiteboard Collaboration"
            desc="Brainstorm ideas visually with a shared digital canvas."
            img="https://cdn.dribbble.com/userupload/8358945/file/original-fcf96d5a0d1f2e4b3c6db007e266de6e.png?resize=800x600"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to Transform Your Teamwork?
        </h2>
        <p className="text-lg mb-6 opacity-90">
          Join thousands of teams already collaborating better with RemoteCollab.
        </p>
        <Link
          to="/signup"
          className="bg-white text-blue-700 font-medium px-8 py-3 rounded-lg hover:bg-blue-50 transition"
        >
          Get Started Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-slate-500 text-sm bg-white border-t">
        © {new Date().getFullYear()} RemoteCollab. All rights reserved.
      </footer>
    </div>
  );
}

const FeatureCard = ({ icon, title, desc, img }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="bg-slate-50 rounded-2xl shadow-md border border-slate-100 p-6 text-center transition-all hover:shadow-lg"
  >
    <div className="flex justify-center mb-3">{icon}</div>
    <h3 className="font-semibold text-lg mb-2 text-slate-800">{title}</h3>
    <p className="text-slate-600 text-sm mb-4">{desc}</p>
    <img
      src={img}
      alt={title}
      className="rounded-xl shadow-sm border border-slate-100"
    />
  </motion.div>
);
