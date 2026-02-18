import React from "react";
import { BsQrCode } from "react-icons/bs";

const Header = () => {
  return (
    <div className="flex flex-col items-center mb-4">
      
      <div className="w-20 h-20 flex items-center justify-center rounded-full bg-linear-to-r from-purple-500 to-pink-500 mb-2">
        <BsQrCode className="w-10 h-10 text-white" />
      </div>

      <h1 className="text-2xl font-bold text-center">
        QR Code Generator
      </h1>

      <p className="text-gray-500 text-sm text-center">
        Generate QR codes for your text or URL
      </p>
    </div>
  );
};

export default Header;
