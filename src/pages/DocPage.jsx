import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { db, auth } from "../firebase";

const TEMPLATES = [
  { id: "blank", title: "Blank", description: "Start with an empty document" },
  { id: "resume", title: "Resume", description: "One-page resume template" },
  { id: "letter", title: "Letter", description: "Professional letter layout" },
  {
    id: "proposal",
    title: "Project Proposal",
    description: "Proposal layout with image area",
  },
];

export default function DocPage() {
  const [user, setUser] = useState(null);
  const [docs, setDocs] = useState([]);
  const [qText, setQText] = useState("");
  const navigate = useNavigate();

  // ✅ Authenticate user (anonymous login)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) setUser(u);
      else signInAnonymously(auth).catch(console.error);
    });
    return () => unsub();
  }, []);

  // ✅ Fetch and listen to documents in Firestore
  useEffect(() => {
    if (!user) return;
    const docsRef = collection(db, "docs");
    const q = query(
      docsRef,
      where("owner", "==", user.uid),
      orderBy("updatedAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setDocs(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  // ✅ Create new document from template
  async function createFromTemplate(templateId = "blank") {
    try {
      if (!user) {
        alert("Please log in first.");
        return;
      }

      const templates = {
        blank: { title: "Untitled document", body: "<p></p>" },
        resume: { title: "Resume", body: "<h2>Your Name</h2><p>Summary...</p>" },
        letter: { title: "Letter", body: "<p>Dear ...</p>" },
        proposal: {
          title: "Project Proposal",
          body: "<h2>Project Name</h2><p>Overview...</p>",
        },
      };

      const content = templates[templateId] || templates.blank;

      const docRef = await addDoc(collection(db, "docs"), {
        owner: user.uid,
        title: content.title,
        body: content.body,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      console.log("✅ New document created:", docRef.id);
      navigate(`/docs/${docRef.id}`);
    } catch (error) {
      console.error("❌ Error creating new document:", error);
    }
  }

  const filteredDocs = docs.filter((d) =>
    d.title?.toLowerCase().includes(qText.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <input
          value={qText}
          onChange={(e) => setQText(e.target.value)}
          placeholder="Search your documents"
          className="border border-gray-300 rounded-lg px-4 py-2 w-1/2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={() => createFromTemplate("blank")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + New
        </button>
      </div>

      {/* Template Gallery */}
      <h2 className="text-gray-700 font-semibold mb-4 text-lg">
        Template Gallery
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {TEMPLATES.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-lg shadow hover:shadow-md cursor-pointer transition"
            onClick={() => createFromTemplate(t.id)}
          >
            <div className="h-32 bg-gray-100 flex items-center justify-center text-gray-700 font-semibold">
              {t.title}
            </div>
            <div className="p-3 border-t text-sm text-gray-500">
              {t.description}
            </div>
          </div>
        ))}
      </div>

      {/* Document List */}
      <h2 className="text-gray-700 font-semibold mb-4 text-lg">
        Your Documents
      </h2>
      {filteredDocs.length === 0 ? (
        <div className="bg-white p-8 text-center text-gray-500 rounded-lg shadow">
          No documents yet. Click “+ New” to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {filteredDocs.map((d) => (
            <Link
              key={d.id}
              to={`/docs/${d.id}`}
              className="bg-white rounded-lg shadow hover:shadow-md transition p-4"
            >
              <h3 className="font-semibold text-gray-800 truncate">
                {d.title || "Untitled"}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {d.updatedAt?.toDate
                  ? d.updatedAt.toDate().toLocaleString()
                  : ""}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
