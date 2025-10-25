import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import jsPDF from "jspdf";

export default function DocsEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [docData, setDocData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const editorRef = useRef(null);
  const typingTimer = useRef(null);

  // 🔄 Load document
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "docs", id), (snap) => {
      if (snap.exists()) setDocData({ id: snap.id, ...snap.data() });
      else setDocData(null);
    });
    return () => unsub();
  }, [id]);

  // 💾 Save content
  async function handleSave() {
    if (!editorRef.current) return;
    setSaving(true);
    await setDoc(
      doc(db, "docs", id),
      {
        title: docData.title,
        body: editorRef.current.innerHTML,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    setSaving(false);
    setSavedMessage("All changes saved");
    setTimeout(() => setSavedMessage(""), 2000);
  }

  // ⌨️ Debounced auto-save
  function handleTyping() {
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => handleSave(), 1000);
  }

  // 📝 Update title
  async function updateTitle(e) {
    await setDoc(
      doc(db, "docs", id),
      { title: e.target.value, updatedAt: serverTimestamp() },
      { merge: true }
    );
  }

  // 🎨 Toolbar actions
  const exec = (command, value = null) => {
    document.execCommand(command, false, value);
    handleSave();
  };

  // 📄 Download as PDF
  const downloadPDF = () => {
    const pdf = new jsPDF("p", "pt", "a4");
    pdf.html(editorRef.current, {
      callback: (doc) => doc.save(`${docData.title || "Document"}.pdf`),
      margin: [40, 40, 40, 40],
      autoPaging: "text",
      html2canvas: { scale: 0.55 },
    });
  };

  if (!docData) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading document...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Bar */}
      <div className="flex justify-between items-center bg-white shadow px-6 py-3 border-b">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 hover:text-blue-600 font-medium"
          >
            ← Back
          </button>
          <input
            type="text"
            defaultValue={docData.title}
            onBlur={updateTitle}
            onChange={(e) => setDocData({ ...docData, title: e.target.value })}
            className="text-lg font-semibold border-b border-transparent focus:border-blue-500 outline-none px-2 py-1"
          />
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          {saving ? (
            <span className="text-blue-600">Saving...</span>
          ) : (
            savedMessage && <span className="text-green-600">{savedMessage}</span>
          )}
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
          >
            Save
          </button>
          <button
            onClick={downloadPDF}
            className="bg-gray-200 text-gray-700 px-3 py-1.5 rounded hover:bg-gray-300 transition"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 bg-white border-b px-6 py-2 shadow-sm sticky top-0 z-10">
        <button onClick={() => exec("bold")} className="toolbar-btn font-bold">
          B
        </button>
        <button onClick={() => exec("italic")} className="toolbar-btn italic">
          I
        </button>
        <button
          onClick={() => exec("underline")}
          className="toolbar-btn underline"
        >
          U
        </button>
        <button
          onClick={() => exec("strikeThrough")}
          className="toolbar-btn line-through"
        >
          S
        </button>
        <button onClick={() => exec("undo")} className="toolbar-btn">
          ↶ Undo
        </button>
        <button onClick={() => exec("redo")} className="toolbar-btn">
          ↷ Redo
        </button>
        <select
          onChange={(e) => exec("fontSize", e.target.value)}
          className="border rounded px-2 py-1 text-sm"
        >
          <option value="3">Normal</option>
          <option value="4">Large</option>
          <option value="5">Larger</option>
          <option value="6">Huge</option>
        </select>
        <input
          type="color"
          onChange={(e) => exec("foreColor", e.target.value)}
          className="w-8 h-8 cursor-pointer border rounded"
        />
        <button onClick={() => exec("insertUnorderedList")} className="toolbar-btn">
          • List
        </button>
        <button onClick={() => exec("insertOrderedList")} className="toolbar-btn">
          1. List
        </button>
        <button onClick={() => exec("justifyLeft")} className="toolbar-btn">
          ⬅
        </button>
        <button onClick={() => exec("justifyCenter")} className="toolbar-btn">
          ⬍
        </button>
        <button onClick={() => exec("justifyRight")} className="toolbar-btn">
          ➡
        </button>
      </div>

      {/* Editable Document */}
      <div className="flex justify-center py-10">
        <div className="bg-white w-full md:w-[70%] lg:w-[60%] xl:w-[50%] rounded-lg shadow p-8 min-h-[70vh]">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleTyping}
            className="outline-none text-gray-800 leading-relaxed min-h-[600px]"
            dangerouslySetInnerHTML={{ __html: docData.body }}
          />
        </div>
      </div>
    </div>
  );
}
