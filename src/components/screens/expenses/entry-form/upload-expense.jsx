import { Button } from "@/components/ui/button";
import { useRef } from "react";
import { TbUpload } from "react-icons/tb";
import uploadImg from "../../../../assets/images/expenses/uploadFile.svg";

const UploadExpense = () => {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      console.log("Selected file:", selectedFile);
    }
  };

  return (
    <div className="flex h-full flex-col items-center space-y-6 border-r border-gray-overlay px-16 py-8">
      <img src={uploadImg} alt="uploadImg" />
      <div className="space-y-2">
        <h4 className="text-center font-semibold text-text-primary">
          Upload Expense Documents
        </h4>
        <p className="text-center text-sm font-normal text-text-secondary">
          Up to 1MB. Please upload receipts or expense-related documents only.
        </p>
      </div>
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".jpg,.png,.pdf" // Add acceptable file types
      />
      {/* Button to trigger file input */}
      <Button
        onClick={handleButtonClick}
        className="flex items-center space-x-2 rounded border border-primary bg-white text-sm font-semibold text-foreground hover:text-white"
      >
        <TbUpload size={22} />
        <span>Browse file</span>
      </Button>
    </div>
  );
};

export default UploadExpense;
