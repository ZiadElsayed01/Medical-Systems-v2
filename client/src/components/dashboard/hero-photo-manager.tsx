"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  createHeroPhoto,
  deleteHeroPhoto,
  getHeroPhotos,
} from "@/lib/product-actions";
import { HeroPhoto } from "@/types/index";
import { Image as ImageIcon, Trash2, Upload, Video } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export function HeroPhotoManager() {
  const [heroPhotos, setHeroPhotos] = useState<HeroPhoto[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch existing hero photos on component mount

  useEffect(() => {
    const fetchHeroPhotos = async () => {
      try {
        const photos = await getHeroPhotos();
        // Add mediaType detection based on file extension
        const photosWithType = photos.map((item) => ({
          ...item,
          mediaType: item.photoUrl.match(/\.(mp4|webm|mov|avi)$/i)
            ? ("video" as const)
            : ("image" as const),
        }));
        setHeroPhotos(photosWithType);
      } catch (error) {
        console.error("Error fetching hero photos:", error);
        toast.error("Failed to load hero photos");
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeroPhotos();
  }, []);

  const handleFileSelect = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type (image or video)
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (!isImage && !isVideo) {
      toast.error("Please select an image or video file");
      return;
    }

    // Check file size (max 20MB for images, 50MB for videos)
    const maxSize = isVideo ? 50 * 1024 * 1024 : 20 * 1024 * 1024;
    if (file.size > maxSize) {
      const maxSizeMB = maxSize / (1024 * 1024);
      toast.error(`File size must be less than ${maxSizeMB}MB`);
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      // Use Next.js API route — reads HttpOnly token server-side, proxies to Spring Boot
      const res = await fetch("/api/upload-hero", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to upload hero media");
      }

      const newPhoto: HeroPhoto = await res.json();
      setHeroPhotos((prev) => [...prev, newPhoto]);
      toast.success("Hero media uploaded successfully");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Error uploading hero media:", error);
      toast.error("Failed to upload hero media");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeletePhoto = async (photoId: number) => {
    try {
      await deleteHeroPhoto(photoId.toString());
      setHeroPhotos((prev) => prev.filter((photo) => photo.id !== photoId));
      toast.success("Hero media deleted successfully");
    } catch (error) {
      console.error("Error deleting hero photo:", error);
      toast.error("Failed to delete hero media");
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 bg-linear-to-r from-blue-100 to-purple-100 rounded-md">
            <ImageIcon className="h-6 w-6 text-primary" />
          </div>
          Hero Section Management
        </CardTitle>
        <p className="text-gray-600 mt-2 text-sm md:text-[18px]">
          Upload and manage hero section media. These images and videos will be
          displayed as a full-width slider on the website home page.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Upload Section */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <Input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Upload className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                Upload Hero Media
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                PNG, JPG, GIF up to 20MB | MP4, WebM up to 50MB
              </p>
            </div>
            <Button
              onClick={handleUploadClick}
              disabled={isUploading}
              className="mt-2"
            >
              {isUploading ? "Uploading..." : "Select Media"}
            </Button>
          </div>
        </div>

        {/* Current Hero Photos */}
        {isLoading ? (
          <div className="text-center py-8 text-gray-500">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p>Loading hero media...</p>
          </div>
        ) : heroPhotos.length > 0 ? (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">
              Current Hero Media
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {heroPhotos.map((photo) => (
                <div key={photo.id} className="relative group">
                  <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    {photo.mediaType === "video" ? (
                      <video
                        src={photo.photoUrl}
                        className="w-full h-full object-cover"
                        controls={false}
                        muted
                        loop
                        autoPlay
                      />
                    ) : (
                      <Image
                        src={photo.photoUrl}
                        alt={`Hero media ${photo.id}`}
                        className="w-full h-full object-cover"
                        width={400}
                        height={300}
                      />
                    )}
                  </div>
                  <div className="absolute top-2 left-2">
                    <div className="bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                      {photo.mediaType === "video" ? (
                        <>
                          <Video className="h-3 w-3" /> Video
                        </>
                      ) : (
                        <>
                          <ImageIcon className="h-3 w-3" /> Image
                        </>
                      )}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute top-2 right-2 transition-opacity"
                    onClick={() => handleDeletePhoto(photo.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <ImageIcon className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No hero media uploaded yet</p>
            <p className="text-sm mt-1">
              Upload your first hero image or video to get started
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
