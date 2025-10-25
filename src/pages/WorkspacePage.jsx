// src/pages/WorkspacePage.jsx
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Layout from "../components/Layout";
import TaskBoard from "../components/TaskBoard";
import ChatBox from "../components/ChatBox";
import DocsEditor from "../components/DocsEditor";
import Whiteboard from "../components/Whiteboard";

export default function WorkspacePage() {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Layout */}
      <Layout title={activeTab}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "Home" && <HomeTab />}
            {activeTab === "Tasks" && <TaskBoard />}
            {activeTab === "Projects" && <Whiteboard />}
            {activeTab === "Chat" && <ChatBox />}
            {activeTab === "Files" && <DocsEditor />}
          </motion.div>
        </AnimatePresence>
      </Layout>
    </div>
  );
}

/* ----------------------------- HOME TAB ----------------------------- */
const HomeTab = () => (
  <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 space-y-4">
    <h2 className="text-2xl font-semibold">Welcome to RemoteCollab 👋</h2>
    <p className="text-slate-600 leading-relaxed">
      This is your all-in-one collaboration dashboard — manage tasks, chat,
      create documents, and brainstorm with your team in real time.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold text-blue-700 mb-2">Team Overview</h3>
        <p className="text-slate-600 text-sm">
          Your team completed <strong>12 tasks</strong> this week. 2 projects in
          progress. 🎯
        </p>
      </div>
      <div className="bg-green-50 border border-green-100 rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold text-green-700 mb-2">Recent Activity</h3>
        <p className="text-slate-600 text-sm">
          John uploaded <em>Team_Plan.docx</em> 2 hours ago.
        </p>
      </div>
    </div>
  </div>
);
