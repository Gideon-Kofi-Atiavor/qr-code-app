// This function handles the download of the QR code
export const downloadQRCode = (url) => {
  if (!url) return;

  const link = document.createElement("a");
  link.href = url;
  link.download = "qrcode.png";
  link.click();
};
