import React from "react";
import { FiTrash2, FiRepeat } from "react-icons/fi";

const QRHistory = ({ history, onSelect, onDelete }) => {
  if (!history.length) return null;

  return (
    <div className="mt-6">
      <h3 className="font-bold mb-2">QR History</h3>

      <div className="max-h-40 overflow-y-auto border rounded-lg p-2">
        {history.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b py-1 text-sm"
          >
            <span className="truncate max-w-40 block">{item}</span>

            <div className="flex gap-2">
              <button
                onClick={() => onSelect(item)}
                className="text-blue-500"
              >
                <FiRepeat />
              </button>

              <button
                onClick={() => onDelete(index)}
                className="text-red-500"
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QRHistory;
