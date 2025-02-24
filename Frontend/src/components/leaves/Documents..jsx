import React, { useState, useEffect } from "react";
import {
  uploadFiles,
  updateFiles,
  getAllFiles,
  downloadFile,
  downloadAadhar,
  downloadPan,
  downloadExperience,
  downloadEducationalDocuments,
} from "../../service/documentService";

const Documents = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const user = JSON.parse(sessionStorage.getItem("user"));
  const employeeId = user?.employeeId;

  // Fetch all documents on component mount
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const files = await getAllFiles();
        // const filteredFiles = files.filter(file => file.employeeId === employeeId);
        setDocuments([...files]);
        console.log("Updated Documents State:", files);
      } catch (error) {
        console.error("Failed to fetch documents:", error);
      }
    };
    fetchDocuments();
  }, []);

  // Handle file download
  const handleDownload = async (employeeId, type) => {
    try {
      const lowerType = type.toLowerCase();
      let fileUrl = "";

      if (lowerType === "aadhar") {
        fileUrl = await downloadAadhar(employeeId);
      } else if (lowerType === "pan") {
        fileUrl = await downloadPan(employeeId);
      } else if (lowerType === "education") {
        fileUrl = await downloadEducationalDocuments(employeeId, { eduType });
      } else if (lowerType === "experience") {
        fileUrl = await downloadExperience(employeeId);
      }

      if (fileUrl) {
        window.open(fileUrl, "_blank"); // ✅ Open file in new tab
      }
    } catch (error) {
      console.error("Failed to download file:", error);
    }
  };

  // Filter documents based on search query
  const filteredDocuments = documents.filter((doc) =>
    doc.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Document Management</h1>
      {/* Search button*/}
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search by Employee Id..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-2 border rounded w-[50vw]"
        />
      </div>

      {/* Document Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Employee ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">File</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc) => (
            <tr key={doc.id} className="hover:bg-gray-100">
              <td className="p-2 border text-center">{doc.employeeId}</td>
              <td className="p-2 border text-center">{doc.documentType}</td>
              <td className="p-2 border text-center">{doc.fileName}</td>
              <td className="p-2 border text-center">
                <div className="flex flex-col space-y-2 items-center">
                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() =>
                        handleDownload(doc.employeeId, doc.documentType)
                      }
                      className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition duration-200"
                    >
                      Download
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Documents;
