const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
  console.warn("Cloudinary environment variables are not set properly");
}

/**
 * Upload image to Cloudinary
 * @param {File} file - The image file to upload
 * @param {Object} options - Upload options
 * @param {string} options.folder - Folder name in Cloudinary
 * @param {number} options.width - Max width for image transformation
 * @param {number} options.height - Max height for image transformation
 * @param {string} options.crop - Crop mode (fill, fit, scale, etc.)
 * @param {string} options.quality - Image quality (auto, best, etc.)
 * @returns {Promise<string>} - Promise resolving to the uploaded image URL
 */
export const uploadImageToCloudinary = async (file, options = {}) => {
  if (!file) {
    throw new Error("No file provided");
  }

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error("Cloudinary configuration is missing");
  }

  // Validate file type
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed");
  }

  // Validate file size (default 5MB limit)
  const maxSize = options.maxSize || 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error(
      `File size should be less than ${maxSize / (1024 * 1024)}MB`,
    );
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  formData.append("cloud_name", CLOUDINARY_CLOUD_NAME);

  // Add optional parameters
  if (options.folder) {
    formData.append("folder", options.folder);
  }

  // Add transformation parameters
  if (options.width || options.height || options.crop || options.quality) {
    const transformation = [];

    if (options.width) transformation.push(`w_${options.width}`);
    if (options.height) transformation.push(`h_${options.height}`);
    if (options.crop) transformation.push(`c_${options.crop}`);
    if (options.quality) transformation.push(`q_${options.quality}`);

    if (transformation.length > 0) {
      formData.append("transformation", transformation.join(","));
    }
  }

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      },
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(
        errorData?.error?.message ||
          `Upload failed with status ${response.status}`,
      );
    }

    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw new Error(`Upload failed: ${error.message}`);
  }
};

/**
 * Upload mess logo with optimized settings
 * @param {File} file - The logo file to upload
 * @returns {Promise<string>} - Promise resolving to the uploaded logo URL
 */
export const uploadMessLogo = async (file) => {
  return uploadImageToCloudinary(file, {
    folder: "mess_logos",
    width: 400,
    height: 400,
    crop: "fill",
    quality: "auto",
    maxSize: 2 * 1024 * 1024, // 2MB limit for logos
  });
};

/**
 * Upload profile picture with optimized settings
 * @param {File} file - The profile picture file to upload
 * @returns {Promise<string>} - Promise resolving to the uploaded profile URL
 */
export const uploadProfilePicture = async (file) => {
  return uploadImageToCloudinary(file, {
    folder: "profile_pictures",
    width: 300,
    height: 300,
    crop: "fill",
    quality: "auto",
    maxSize: 1 * 1024 * 1024, // 1MB limit for profile pics
  });
};

/**
 * Upload general images with default settings
 * @param {File} file - The image file to upload
 * @param {string} folder - The folder name
 * @returns {Promise<string>} - Promise resolving to the uploaded image URL
 */
export const uploadGeneralImage = async (file, folder = "general") => {
  return uploadImageToCloudinary(file, {
    folder,
    width: 800,
    height: 600,
    crop: "limit",
    quality: "auto",
  });
};

/**
 * Generate Cloudinary transformation URL
 * @param {string} publicId - The public ID of the image
 * @param {Object} options - Transformation options
 * @returns {string} - Transformed image URL
 */
export const getTransformedImageUrl = (publicId, options = {}) => {
  if (!CLOUDINARY_CLOUD_NAME) {
    console.warn("Cloudinary cloud name is not configured");
    return publicId;
  }

  const transformations = [];

  if (options.width) transformations.push(`w_${options.width}`);
  if (options.height) transformations.push(`h_${options.height}`);
  if (options.crop) transformations.push(`c_${options.crop}`);
  if (options.quality) transformations.push(`q_${options.quality}`);
  if (options.format) transformations.push(`f_${options.format}`);

  const transformStr =
    transformations.length > 0 ? `${transformations.join(",")}` : "";

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformStr}/${publicId}`;
};
