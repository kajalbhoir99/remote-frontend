import React, { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import SimplePeer from "simple-peer";

const SERVER_URL = "http://localhost:5000";
const socket = io(SERVER_URL);

const Video = () => {
  const [peers, setPeers] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const userVideo = useRef();
  const peersRef = useRef([]);
  const userStream = useRef(null);
  const userName = localStorage.getItem("userName") || "Guest";
  const roomId = "global-video-room";

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((stream) => {
      userStream.current = stream;
      if (userVideo.current) userVideo.current.srcObject = stream;

      socket.emit("join-room", roomId, userName);

      socket.on("participants", setParticipants);

      socket.on("user-joined", (userId) => {
        const peer = createPeer(userId, socket.id, stream);
        peersRef.current.push({ peerId: userId, peer });
        setPeers((prev) => [...prev, peer]);
      });

      socket.on("signal", (data) => {
        const item = peersRef.current.find((p) => p.peerId === data.from);
        if (item) item.peer.signal(data.signal);
        else {
          const peer = addPeer(data.signal, data.from, stream);
          peersRef.current.push({ peerId: data.from, peer });
          setPeers((prev) => [...prev, peer]);
        }
      });

      socket.on("user-left", (userId) => {
        const peerObj = peersRef.current.find((p) => p.peerId === userId);
        if (peerObj) peerObj.peer.destroy();
        peersRef.current = peersRef.current.filter((p) => p.peerId !== userId);
        setPeers(peersRef.current.map((p) => p.peer));
      });

      socket.on("chat-message", (msg) => setChatMessages((prev) => [...prev, msg]));
      socket.on("hand-raised", ({ userId }) => {
        const name =
          participants.find((p) => p.id === userId)?.name || `User ${userId.substring(0, 5)}`;
        alert(`${name} raised their hand ✋`);
      });
      socket.on("force-mute", () => {
        userStream.current.getAudioTracks()[0].enabled = false;
      });
    });

    return () => {
      socket.disconnect();
      peersRef.current.forEach(({ peer }) => peer.destroy());
    };
  }, []);

  const createPeer = (userToSignal, callerId, stream) => {
    const peer = new SimplePeer({ initiator: true, trickle: false, stream });
    peer.on("signal", (signal) => {
      socket.emit("signal", { to: userToSignal, from: callerId, signal });
    });
    return peer;
  };

  const addPeer = (incomingSignal, fromId, stream) => {
    const peer = new SimplePeer({ initiator: false, trickle: false, stream });
    peer.on("signal", (signal) => {
      socket.emit("signal", { to: fromId, signal });
    });
    peer.signal(incomingSignal);
    return peer;
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const msg = { text: message, sender: userName, time: new Date().toLocaleTimeString() };
      socket.emit("chat-message", msg);
      setChatMessages((prev) => [...prev, msg]);
      setMessage("");
    }
  };

  const toggleHand = () => {
    socket.emit("raise-hand");
    setHandRaised(true);
    setTimeout(() => setHandRaised(false), 4000);
  };

  const toggleMute = () => {
    const track = userStream.current.getAudioTracks()[0];
    track.enabled = !track.enabled;
  };

  const muteAll = () => {
    participants.forEach((p) => {
      if (p.id !== socket.id) socket.emit("mute-user", p.id);
    });
  };

  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      const screenTrack = screenStream.getVideoTracks()[0];
      peersRef.current.forEach(({ peer }) => {
        const sender = peer.streams[0].getVideoTracks()[0];
        peer.replaceTrack(sender, screenTrack, peer.streams[0]);
      });
      userVideo.current.srcObject = screenStream;
      screenTrack.onended = stopScreenShare;
      setIsScreenSharing(true);
    } else stopScreenShare();
  };

  const stopScreenShare = () => {
    const videoTrack = userStream.current.getVideoTracks()[0];
    peersRef.current.forEach(({ peer }) => {
      const sender = peer.streams[0].getVideoTracks()[0];
      peer.replaceTrack(sender, videoTrack, peer.streams[0]);
    });
    userVideo.current.srcObject = userStream.current;
    setIsScreenSharing(false);
  };

  return (
    <div className="flex h-full bg-gray-100">
      {/* Left: Video Grid */}
      <div className="flex-1 grid grid-cols-2 gap-4 p-4 overflow-auto">
        <div className="relative">
          <video ref={userVideo} autoPlay muted playsInline className="rounded-lg shadow-md border" />
          <p className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
            You ({userName})
          </p>
        </div>
        {peers.map((peer, i) => (
          <VideoPlayer key={i} peer={peer} />
        ))}
      </div>

      {/* Right: Participants + Chat */}
      <div className="w-80 bg-white border-l border-gray-300 flex flex-col">
        <div className="bg-blue-600 text-white font-semibold p-3 rounded-t">Participants</div>
        <div className="flex-1 overflow-y-auto p-3">
          {participants.map((p) => (
            <div
              key={p.id}
              className="flex justify-between items-center border-b py-2 text-sm text-gray-700"
            >
              <span>{p.name}</span>
              {p.id === socket.id && <span className="text-xs text-green-500">You</span>}
            </div>
          ))}
        </div>

        <div className="bg-blue-600 text-white font-semibold p-3">Chat</div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {chatMessages.map((msg, i) => (
            <div
              key={i}
              className={`p-2 rounded-lg ${
                msg.sender === userName ? "bg-blue-100 text-right" : "bg-gray-100 text-left"
              }`}
            >
              <p className="text-xs font-semibold">{msg.sender}</p>
              <p>{msg.text}</p>
              <span className="text-xs text-gray-400">{msg.time}</span>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="p-2 flex gap-2 border-t">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type message..."
            className="flex-1 border rounded px-2 py-1 text-sm"
          />
          <button className="bg-blue-500 text-white px-3 rounded">Send</button>
        </form>
      </div>

      {/* Bottom Control Bar */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
        <button onClick={toggleMute} className="bg-gray-700 text-white px-4 py-2 rounded shadow">
          🎙️ Toggle Mute
        </button>
        <button
          onClick={toggleHand}
          className={`px-4 py-2 rounded shadow ${
            handRaised ? "bg-yellow-500 text-white" : "bg-gray-700 text-white"
          }`}
        >
          ✋ Raise Hand
        </button>
        <button
          onClick={toggleScreenShare}
          className={`px-4 py-2 rounded shadow ${
            isScreenSharing ? "bg-red-500" : "bg-green-500"
          } text-white`}
        >
          {isScreenSharing ? "Stop Share" : "Share Screen"}
        </button>
        <button
          onClick={muteAll}
          className="bg-red-600 text-white px-4 py-2 rounded shadow hover:bg-red-700"
        >
          🔇 Mute All
        </button>
      </div>
    </div>
  );
};

const VideoPlayer = ({ peer }) => {
  const ref = useRef();
  useEffect(() => {
    peer.on("stream", (stream) => (ref.current.srcObject = stream));
  }, [peer]);
  return <video playsInline autoPlay ref={ref} className="rounded-lg border shadow-md" />;
};

export default Video;
