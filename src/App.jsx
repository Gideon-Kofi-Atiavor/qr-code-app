import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import QRInput from "./components/QRInput";
import QRModal from "./components/QRModal";
import QRHistory from "./components/QRHistory";

const App = () => {
  const [inputText, setInputText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  // Load history when app starts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("qrHistory")) || [];
    setHistory(saved);
  }, []);

  const handleGenerate = (value) => {
    if (!value.trim()) return;

    setInputText(value);
    setShowModal(true);

    const newHistory = [value, ...history];
    setHistory(newHistory);
    localStorage.setItem("qrHistory", JSON.stringify(newHistory));
  };

  const deleteHistoryItem = (index) => {
    const newHistory = history.filter((_, i) => i !== index);
    setHistory(newHistory);
    localStorage.setItem("qrHistory", JSON.stringify(newHistory));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-purple-400 to-pink-400 p-4 animated-bg">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <Header />
        <QRInput inputText={inputText} setInputText={setInputText} onGenerate={handleGenerate} />
        <QRHistory history={history} onSelect={handleGenerate} onDelete={deleteHistoryItem} />
      </div>

      {showModal && (
        <QRModal
          inputText={inputText}
          onClose={() => setShowModal(false)}
          copied={copied}
          setCopied={setCopied}
        />
      )}
    </div>
  );
};

export default App;
