'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef } from 'react';
import { FaRegCircleXmark } from 'react-icons/fa6';

export default function GridImages(props: any) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [loadedImages, setLoadedImages] = useState<boolean[]>([]);
  const images = props.photos;

  // Handle image click to open in modal
  const handleImageClick = (src: string) => {
    setSelectedImage(src);
  };

  // Handle modal close
  const handleClose = () => {
    setSelectedImage(null);
  };

  // Add fade-in effect for images when they come into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
          }
        });
      },
      { threshold: 0.5 }
    );

    imageRefs.current.forEach((img) => {
      if (img) observer.observe(img);
    });

    // Cleanup observer on unmount
    return () => {
      imageRefs.current.forEach((img) => {
        if (img) observer.unobserve(img);
      });
    };
  }, []);

  return (
    <div>
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 lg:gap-5">
              {images.map((img: any, index: any) => (
                <div key={index} className="lg:mb-5 mb-4 px-2 md:px-0">
                  {/* Add spacing around each image */}
                  <img src={img.src ? img.src : img} alt={`Gallery Image ${index + 1}`}
                    className="cursor-pointer transition-opacity duration-300 w-full h-auto rounded-lg shadow-lg"
                    onClick={() => handleImageClick(img.src ? img.src : img)}
                    onLoad={() => {
                      const updatedLoadedImages = [...loadedImages];
                      updatedLoadedImages[index] = true;
                      setLoadedImages(updatedLoadedImages);
                    }}
                    ref={(el) => {
                      if (el) {
                        imageRefs.current[index] = el; // Assign the element to the ref array
                      }
                    }}
                  />
                </div>
              ))}
            </div>
             {/* Modal with full-screen image */}
             {selectedImage && (
              <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50" onClick={handleClose}>
                <div className="relative">
                  <img src={selectedImage} alt="Full Image"
                    className="w-full h-auto max-w-[80vw] max-h-[80vh] object-contain transition-all transform rounded-lg"
                  />
                  <button type='button' title='Close'
                    className="absolute top-[-1rem] right-[-1rem] text-blue-950 bg-white rounded-full p-2 text-3xl" onClick={handleClose}>
                      <FaRegCircleXmark/>
                  </button>
                </div>
              </div>
            )}
    </div>
  )
}
