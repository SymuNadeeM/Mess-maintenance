"use client";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { EditIcon, ImageIcon } from "lucide-react";
import { useRef } from "react";
import Dropzone from "react-dropzone";

const ImagePreview = ({ url, onEdit, isUploading }) => (
  <div className="relative aspect-square rounded-full border-2 border-dashed border-primary">
    <button
      type="button"
      className="absolute -right-2 bottom-1 rounded-full bg-white p-1 shadow-sm disabled:opacity-50"
      onClick={onEdit}
      disabled={isUploading}
    >
      <EditIcon className="h-4 w-4 text-primary" />
    </button>
    <img
      src={url}
      height={40}
      width={40}
      alt="profile"
      className="border-border h-full w-full rounded-full border object-cover"
    />
    {isUploading && (
      <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black bg-opacity-50">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
      </div>
    )}
  </div>
);

export default function ProfileUpload({
  profilePicture,
  setProfilePicture,
  isUploading = false,
  uploadedUrl = "",
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (file) {
      // Create preview URL immediately
      const imageUrl = URL.createObjectURL(file);
      setProfilePicture(imageUrl);

      // Call parent handler with the actual file for upload
      if (setProfilePicture) {
        setProfilePicture(file);
      }
    }
  };

  const handleDropzoneChange = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      // Create preview URL immediately
      const imageUrl = URL.createObjectURL(file);
      setProfilePicture(imageUrl);

      // Call parent handler with the actual file for upload
      if (setProfilePicture) {
        setProfilePicture(file);
      }
    }
  };

  // Display uploaded URL or preview URL
  const displayUrl =
    uploadedUrl || (typeof profilePicture === "string" ? profilePicture : null);

  return (
    <div className="flex w-full items-center gap-3">
      <div className="mt-1 w-full max-w-16">
        {displayUrl ? (
          <>
            <ImagePreview
              url={displayUrl}
              onEdit={() => fileInputRef.current?.click()}
              isUploading={isUploading}
            />
            {/* Hidden input for edit functionality */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".png,.jpg,.jpeg,.webp"
              className="hidden"
              disabled={isUploading}
            />
          </>
        ) : (
          <Dropzone
            onDrop={handleDropzoneChange}
            accept={{
              "image/png": [".png", ".jpg", ".jpeg", ".webp"],
            }}
            maxFiles={1}
            disabled={isUploading}
          >
            {({
              getRootProps,
              getInputProps,
              isDragActive,
              isDragAccept,
              isDragReject,
            }) => (
              <div
                {...getRootProps()}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-full border-2 border-dashed bg-primary focus:border-primary focus:outline-none",
                  {
                    "border-primary bg-secondary": isDragActive && isDragAccept,
                    "border-destructive bg-destructive/20":
                      isDragActive && isDragReject,
                    "cursor-not-allowed opacity-50": isUploading,
                  },
                )}
              >
                <input
                  {...getInputProps()}
                  id="profile"
                  disabled={isUploading}
                />
                {isUploading ? (
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                ) : (
                  <ImageIcon
                    className="h-8 w-8 text-white"
                    strokeWidth={1.25}
                  />
                )}
              </div>
            )}
          </Dropzone>
        )}
      </div>
      <Label htmlFor="profile" className={isUploading ? "opacity-50" : ""}>
        {isUploading ? "Uploading logo..." : "Upload a logo"}
      </Label>
    </div>
  );
}
