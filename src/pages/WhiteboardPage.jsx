import React, { useState } from "react";
import Whiteboard from "../components/Whiteboard";

export default function WhiteboardPage({ workspaceId }) {
  const [currentWorkspaceId, setCurrentWorkspaceId] = useState(workspaceId || "default-whiteboard");

  return (
    <div className="p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-blue-700">Collaborative Whiteboard</h1>
      <input
        type="text"
        placeholder="Workspace ID"
        value={currentWorkspaceId}
        onChange={(e) => setCurrentWorkspaceId(e.target.value)}
        className="border p-2 rounded w-64 mb-4"
      />
      <Whiteboard workspaceId={currentWorkspaceId} />
    </div>
  );
}
