interface UploadMetadata {
  name: string;
  size: number;
  contentType: string;
}

interface UploadResponse {
  uploadURL: string;
  objectPath: string;
  metadata: UploadMetadata;
}

/**
 * Helper for CMS file uploads using Replit Object Storage.
 * Implements a two-step presigned URL flow:
 * 1. Request presigned URL with metadata
 * 2. Upload file directly to the storage provider
 */
export async function uploadFile(file: File): Promise<{ url: string }> {
  // Step 1: Request presigned URL
  const response = await fetch("/api/uploads/request-url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: file.name,
      size: file.size,
      contentType: file.type || "application/octet-stream",
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to get upload URL");
  }

  const { uploadURL, objectPath } = await response.json();

  // Step 2: Upload file directly
  const uploadRes = await fetch(uploadURL, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type || "application/octet-stream" },
  });

  if (!uploadRes.ok) {
    throw new Error("Storage provider upload failed");
  }

  return { url: objectPath };
}
