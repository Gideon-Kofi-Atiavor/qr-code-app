import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { FiDownload, FiCopy, FiShare2, FiX } from "react-icons/fi";
import { copyToClipboard } from "../utils/copyToClipboard.js";
import { downloadQRCode } from "../utils/downloadQRCode.js";
import Spinner from "./Spinner";

const QRModal = ({ inputText, onClose, copied, setCopied }) => {
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (!inputText) return;

  setLoading(true);

  setTimeout(() => {
    QRCode.toDataURL(inputText)
      .then((url) => {
        setQrUrl(url);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, 700);   
}, [inputText]);

  const handleCopy = () => copyToClipboard(inputText, setCopied);
  const handleDownload = () => downloadQRCode(qrUrl);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: "QR Code", text: inputText });
    } else {
      alert("Sharing not supported on this device");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl text-center relative">

        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500"
        >
          <FiX />
        </button>

        {loading ? (
          <Spinner />
        ) : (
          <img src={qrUrl} alt="QR Code" className="mx-auto" />
        )}

        <div className="flex gap-3 mt-4 justify-center">
          <button onClick={handleDownload} className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded">
            <FiDownload /> Download
          </button>

          <button onClick={handleCopy} className="flex items-center gap-1 bg-gray-200 px-3 py-2 rounded">
            <FiCopy /> {copied ? "Copied!" : "Copy"}
          </button>

          <button onClick={handleShare} className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded">
            <FiShare2 /> Share
          </button>
        </div>

      </div>
    </div>
  );
};

export default QRModal;
