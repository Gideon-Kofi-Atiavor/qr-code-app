import React, { useState } from "react";

//Function for the cloudinary image upload
const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "qr_code_image_upload"); 

  try {
    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dfxxjiotm/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (data.secure_url) {
      return data.secure_url;
    } else {
      console.error(data);
      alert("Upload failed. Check your preset or cloud name.");
      return null;
    }
  } catch (err) {
    console.error("Cloudinary upload failed", err);
    alert("Image upload failed. Try again.");
    return null;
  }
};

const QRInput = ({ inputText, setInputText, onGenerate }) => {
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  //This function handles the image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImageFile(file);
  };

  /* Generate QR */
  const handleGenerateClick = async () => {
  if (!inputText.trim() && !imageFile) {
    alert("Enter text OR upload image");
    return;
  }

  // If image uploaded
  if (imageFile) {
    setUploading(true);
    const imageUrl = await uploadImageToCloudinary(imageFile);
    setUploading(false);

    if (imageUrl) {
      onGenerate(imageUrl);
    }
  } 
  else {
    onGenerate(inputText);
  }
};

  // Reset button 
  const handleReset = () => {
    setInputText("");
    setImageFile(null);
  };

  return (
    <div className="flex flex-col">

      {/* TEXT INPUT */}
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter text or URL..."
        className="w-full border rounded-lg p-3 mb-4"
        disabled={uploading}
      />

      {/* IMAGE UPLOAD */}
      <div className="mb-4">
        <label className="block mb-2 font-medium">
          Upload Image:
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full border rounded-lg p-2"
          disabled={uploading}
        />
      </div>

      {/* IMAGE PREVIEW */}
      {imageFile && (
        <img
          src={URL.createObjectURL(imageFile)}
          alt="preview"
          className="w-32 h-32 object-cover mt-2 mx-auto rounded-lg"
        />
      )}

      {/* BUTTONS */}
      <div className="flex gap-2 mt-4">
        <button
          onClick={handleGenerateClick}
          className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Generate QR Code"}
        </button>

        <button
          onClick={handleReset}
          className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
          disabled={uploading}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default QRInput;
