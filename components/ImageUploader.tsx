import React, { useState, useCallback, useMemo } from 'react';
import { PhotoIcon } from './icons/PhotoIcon';

interface ImageUploaderProps {
  imageFile: File | null;
  onImageChange: (file: File | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ imageFile, onImageChange }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageChange(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageChange(e.dataTransfer.files[0]);
    }
  }, [onImageChange]);

  const handleDragEvents = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const previewUrl = useMemo(() => {
    return imageFile ? URL.createObjectURL(imageFile) : null;
  }, [imageFile]);

  return (
    <div className="w-full">
      <h2 className="text-xl font-semibold text-gray-200 mb-4 text-center">
        {imageFile ? "Here's Your Photo" : "Start by Uploading Your Photo"}
      </h2>
      <label
        htmlFor="image-upload"
        onDrop={handleDrop}
        onDragEnter={handleDragEvents}
        onDragOver={handleDragEvents}
        onDragLeave={handleDragEvents}
        className={`flex justify-center items-center w-full max-w-md mx-auto h-72 px-6 transition bg-gray-900/50 border-2 border-dashed rounded-2xl cursor-pointer
                    ${isDragging ? 'border-purple-500 bg-gray-800' : 'border-gray-700 hover:border-gray-500'}
                    relative overflow-hidden group`}
      >
        {previewUrl ? (
          <>
            <img src={previewUrl} alt="Preview" className="object-cover w-full h-full rounded-xl" />
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-lg font-semibold">Change Photo</span>
            </div>
          </>
        ) : (
          <div className="space-y-2 text-center">
            <PhotoIcon />
            <div className="flex text-sm text-gray-400">
              <span className="font-semibold text-purple-400">Click to upload</span>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">High-resolution, front-facing photos work best</p>
          </div>
        )}
      </label>
      <input
        id="image-upload"
        name="image-upload"
        type="file"
        className="sr-only"
        accept="image/png, image/jpeg, image/gif"
        onChange={handleFileChange}
      />
    </div>
  );
};