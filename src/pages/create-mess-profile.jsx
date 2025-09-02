"use client";
import ProfileUpload from "@/components/screens/auth/profile-upload";
import TrustedUser from "@/components/shared/trusted-user";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useMess from "@/hooks/use-mess";
import { uploadMessLogo } from "@/lib/cloudinary";
import { useEffect, useState } from "react";

const CreateMessProfilePage = () => {
  const [profilePicture, setProfilePicture] = useState(null);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  const {
    createMessRegister,
    createMessHandleSubmit,
    createMessErrors,
    onSubmitCreateMess,
    isCreatingMess,
    createMessSetValue,
    createMessWatch,
  } = useMess();

  const logoUrl = createMessWatch("logo");

  useEffect(() => {
    const subscription = createMessWatch((value, { name }) => {
      if (name === "logo") {
        setProfilePicture(value);
      }
    });
    return () => subscription.unsubscribe();
  }, [createMessWatch]);

  // Cloudinary upload function using utility
  const uploadToCloudinary = async (file) => {
    try {
      setIsUploadingLogo(true);
      const uploadedUrl = await uploadMessLogo(file);
      return uploadedUrl;
    } catch (error) {
      console.error("Cloudinary upload error:", error);
      throw error;
    } finally {
      setIsUploadingLogo(false);
    }
  };

  // Handle profile picture change
  const handleProfilePictureChange = async (file) => {
    if (file) {
      if (file instanceof File) {
        try {
          const uploadedUrl = await uploadToCloudinary(file);
          createMessSetValue("logo", uploadedUrl);
          console.log("Logo uploaded successfully:", uploadedUrl);
        } catch (error) {
          console.error("Failed to upload logo:", error);
        }
      } else {
        createMessSetValue("logo", file);
      }
    }
  };

  const handleFormSubmit = async (data) => {
    try {
      const messProfile = data;

      console.log("Submitting Mess Profile:", messProfile);
      await onSubmitCreateMess(messProfile);
    } catch (error) {
      console.error("Form submission failed:", error);
    }
  };

  return (
    <div className="flex w-[300px] flex-col items-center gap-3 sm:w-[480px] sm:gap-8 lg:w-[640px]">
      <div className="auth-box-shadow w-full space-y-6 rounded-[10px] bg-white p-4 text-text-secondary sm:space-y-12 sm:rounded-3xl sm:p-16">
        <div className="space-y-1">
          <h2 className="font-sf-pro-display text-lg font-bold text-text-primary sm:text-2xl">
            Create mess/hostel/hall profile
          </h2>
          <p className="font-sf-pro-display text-sm font-normal">
            Provide the details below to set up your first accommodation,
            whether it&apos;s a mess, hostel, or hall.
          </p>
        </div>

        <form
          onSubmit={createMessHandleSubmit(handleFormSubmit)}
          autoComplete="off"
          className="space-y-3 sm:space-y-6"
        >
          {/* Mess Type Selection */}
          <div className="space-y-2 text-gray-scale700">
            <h5 className="font-medium">What would you like to manage?</h5>
            <div className="flex items-center gap-3">
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  {...createMessRegister("type", {
                    required: "Please select a type",
                  })}
                  value="mess"
                  id="r1-horizontal"
                  className="radio-item"
                />
                <Label htmlFor="r1-horizontal">Mess</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  {...createMessRegister("type", {
                    required: "Please select a type",
                  })}
                  value="hostel"
                  id="r2-horizontal"
                  className="radio-item"
                />
                <Label htmlFor="r2-horizontal">Hostel</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="radio"
                  {...createMessRegister("type", {
                    required: "Please select a type",
                  })}
                  value="hall"
                  id="r3-horizontal"
                  className="radio-item"
                />
                <Label htmlFor="r3-horizontal">Hall</Label>
              </div>
            </div>
            {createMessErrors.type && (
              <p className="text-xs text-red-500">
                {createMessErrors.type.message}
              </p>
            )}
          </div>

          <div className="w-full border-t border-dashed border-[#09114229] bg-transparent" />

          {/* Mess Name */}
          <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="name"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Name
            </label>
            <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <Input
                {...createMessRegister("name", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
                placeholder="Enter your mess/hostel/hall name"
                id="name"
                className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {createMessErrors.name && (
              <p className="pl-1 text-xs text-red-500">
                {createMessErrors.name.message}
              </p>
            )}
          </div>

          {/* Address */}
          {/*    <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="address"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Address
            </label>
            <div className="w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <Textarea
                {...createMessRegister("address", {
                  required: "Address is required",
                  minLength: {
                    value: 10,
                    message: "Address must be at least 10 characters",
                  },
                })}
                placeholder="Enter complete address"
                id="address"
                className="min-h-[60px] w-full resize-none rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
                rows={3}
              />
            </div>
            {createMessErrors.address && (
              <p className="pl-1 text-xs text-red-500">
                {createMessErrors.address.message}
              </p>
            )}
          </div> */}

          {/* Phone */}
          {/*    <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="phone"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Phone
            </label>
            <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <Input
                {...createMessRegister("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^(\+88)?01[3-9]\d{8}$/,
                    message: "Please enter a valid Bangladeshi phone number",
                  },
                })}
                placeholder="Enter phone number (e.g., 01712345678)"
                id="phone"
                className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {createMessErrors.phone && (
              <p className="pl-1 text-xs text-red-500">
                {createMessErrors.phone.message}
              </p>
            )}
          </div> */}

          {/* Capacity */}
          {/*    <div className="space-y-1 sm:space-y-2">
            <label
              htmlFor="capacity"
              className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700"
            >
              Capacity
            </label>
            <div className="h-8 w-full rounded-[4px] border-l border-r border-t border-gray-scale200">
              <Input
                {...createMessRegister("capacity", {
                  required: "Capacity is required",
                  min: {
                    value: 1,
                    message: "Capacity must be at least 1",
                  },
                  max: {
                    value: 1000,
                    message: "Capacity cannot exceed 1000",
                  },
                })}
                type="number"
                placeholder="Enter maximum capacity"
                id="capacity"
                className="h-full w-full rounded-[4px] border-b border-l-0 border-r-0 border-t-0 border-gray-scale400 bg-white px-3 py-2.5 font-sf-pro-display text-sm outline-none placeholder:text-[#0911427A] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {createMessErrors.capacity && (
              <p className="pl-1 text-xs text-red-500">
                {createMessErrors.capacity.message}
              </p>
            )}
          </div> */}

          <div className="w-full border-t border-dashed border-[#09114229] bg-transparent" />

          {/* Bazaar Feature Checkbox */}
          <div className="space-y-1 sm:space-y-1.5">
            <div className="flex items-center space-x-2">
              <Checkbox id="isActive" {...createMessRegister("isActive")} />
              <label
                htmlFor="isActive"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Use Bazaar feature
              </label>
            </div>
            <p className="pl-6 text-xs">
              By selecting this, all basic bazaar-related accounts, such as
              Rice, Potato, and Tomato, will be automatically created as expense
              accounts for your bookkeeping.
            </p>
          </div>

          {/* Profile Picture Upload */}
          <div className="space-y-1 sm:space-y-2">
            <label className="pl-1 font-sf-pro-display text-sm font-medium text-gray-scale700">
              Logo/Picture {isUploadingLogo && "(Uploading...)"}
            </label>
            <ProfileUpload
              profilePicture={profilePicture}
              setProfilePicture={handleProfilePictureChange}
              isUploading={isUploadingLogo}
              uploadedUrl={logoUrl}
            />
            {logoUrl && (
              <p className="pl-1 text-xs text-green-600">
                Logo uploaded successfully!
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isCreatingMess || isUploadingLogo}
            className="flex h-8 w-full items-center justify-center rounded-[4px] font-sf-pro-display text-sm font-medium disabled:opacity-50"
          >
            {isCreatingMess ? "Creating..." : "Let's create"}
          </Button>
        </form>
      </div>
      <TrustedUser />
    </div>
  );
};

export default CreateMessProfilePage;
