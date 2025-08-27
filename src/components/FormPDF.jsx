import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useRef } from "react";

const FormPDF = () => {
  const printRef = useRef(null);

  const handleDownloadPDF = async () => {
    const element = printRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2, // better quality
      useCORS: true,
      backgroundColor: "#f5f5f5",
    });

    const data = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "a4",
    });

    // Full width of A4
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgProps = pdf.getImageProperties(data);
    const pdfHeight = (imgProps.height * pageWidth) / imgProps.width;

    pdf.addImage(data, "PNG", 0, 0, pageWidth, pdfHeight);
    pdf.save("mypdf.pdf");
  };

  return (
    <div ref={printRef} className="w-7/12 mx-auto p-12">
      <div >
        {/* ✅ Used HEX color instead of Tailwind's OKLCH */}
        <h1
          className="text-center text-2xl font-bold mb-4"
          style={{ color: "#4f46e5" }} // text-indigo-600
        >
          Table For me
        </h1>
        <img src="logo.png" alt="logo" className="w-16 h-16" />

        <div>
          <table className="w-full border-collapse border">
            {/* ✅ Table Head */}
            <thead>
              <tr
                className="w-full border"
                style={{ backgroundColor: "#f3f4f6" }} // bg-gray-100
              >
                <th className="p-2 border">S.No</th>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Roll</th>
                <th className="p-2 border">Subject</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>

            {/* ✅ Table Body */}
            <tbody>
              {Array(15).fill(0).map((item, index) => (
                <tr key={index} className="text-center border">
                    <td className="text-md p-2 border">{index + 1}</td>
                  <td className="text-md p-2 border">Manjit Singh</td>
                  <td className="border">1234512</td>
                  <td className="border">Java</td>
                  <td className="border">
                    <div className="flex justify-center items-center">
                      <button
                        className="h-10 w-10 rounded-full m-1 text-white"
                        style={{ backgroundColor: "#22c55e" }} // bg-green-500
                      >
                        Add
                      </button>
                      <button
                        className="h-10 w-10 rounded-full m-1 text-white"
                        style={{ backgroundColor: "#ef4444" }} // bg-red-500
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

            {/* ✅ Table Footer */}
            <tfoot>
              <tr
                className="border"
                style={{ backgroundColor: "#f9fafb" }} // bg-gray-50
              >
                <td colSpan="4" className="p-2 text-center font-semibold">
                  End of Table
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* ✅ Button also fixed */}
      <button
        onClick={handleDownloadPDF}
        className="p-2 mt-8 text-white rounded-xl"
        style={{ backgroundColor: "#2563eb" }} // bg-blue-600
      >
        Download PDF
      </button>
    </div>
  );
};

export default FormPDF;
