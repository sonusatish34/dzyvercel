import Image from 'next/image';
import { useState } from 'react';
import { IoMdPhotos, IoMdClose } from 'react-icons/io';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

const PropertyGallery = ({ selectedAtt }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filter out invalid image URLs or kitchen images
  const filteredImages = (selectedAtt?.images || []).filter(
    (img) => img?.attribute_value && !img?.attribute_name?.includes('kitchen')
  );

  const mainImage = filteredImages[0]?.attribute_value || '/placeholder.jpg';
  const gridImages = filteredImages.slice(1, 5);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <>
      {/* ================= 5-IMAGE GRID SHOWCASE ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 rounded-2xl overflow-hidden my-4 max-w-7x lg:mx-24 mx-">
        {/* Large Main Feature Image (Image #1) */}
        <div
          onClick={() => openLightbox(0)}
          className="col-span-1 md:col-span-2 relative h-[280px] sm:h-[360px] md:h-[420px] rounded-xl md:rounded-l-2xl overflow-hidden cursor-pointer group"
        >
          <Image
            src={mainImage}
            alt="Main Farmhouse View"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            priority
          />
        </div>

        {/* 2x2 Sub-Image Grid (Images #2 to #5) */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 h-[280px] sm:h-[360px] md:h-[420px]">
          {gridImages.map((img, idx) => {
            const actualIndex = idx + 1;
            const isLastThumbnail = idx === 3;

            return (
              <div
                key={idx}
                onClick={() => !isLastThumbnail && openLightbox(actualIndex)}
                className="relative h-full rounded-lg sm:rounded-xl overflow-hidden cursor-pointer group"
              >
                <Image
                  src={img.attribute_value}
                  alt={`Farmhouse preview ${actualIndex}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* 4th Sub-Image Overlay Button */}
                {isLastThumbnail && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsModalOpen(true);
                    }}
                    className="absolute inset-0 bg-black/40 hover:bg-black/50 backdrop-blur-[1px] transition flex items-center justify-center"
                  >
                    <div className="bg-black/75 border border-white/30 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg">
                      <IoMdPhotos className="size-4" />
                      <span>View all Photos</span>
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= ALL PHOTOS POPUP MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-900">All Photos</h2>
                <p className="text-xs text-gray-500">{filteredImages.length} photos available</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-full transition"
              >
                <IoMdClose className="size-6" />
              </button>
            </div>

            {/* Scrollable Modal Photo Grid */}
            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => openLightbox(idx)}
                  className="relative h-64 rounded-xl overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={img.attribute_value}
                    alt={`Photo ${idx + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                    {idx + 1} / {filteredImages.length}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= FULL-SCREEN LIGHTBOX VIEWER ================= */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-2 sm:p-6">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 text-white/80 hover:text-white p-2 bg-white/10 rounded-full backdrop-blur-md transition"
          >
            <IoMdClose className="size-7" />
          </button>

          {/* Image Counter */}
          <div className="absolute top-5 left-5 z-50 text-white/90 text-sm font-semibold bg-black/50 px-3 py-1 rounded-md border border-white/20">
            {lightboxIndex + 1} / {filteredImages.length}
          </div>

          {/* Previous Arrow */}
          <button
            onClick={prevImage}
            className="absolute left-3 sm:left-6 z-50 text-white p-2 sm:p-3 bg-black/50 hover:bg-black/80 rounded-full border border-white/20 transition"
          >
            <IoIosArrowBack className="size-6 sm:size-8" />
          </button>

          {/* Full Screen Image Container */}
          <div className="relative w-full max-w-5xl h-[80vh] sm:h-[88vh]">
            <Image
              src={filteredImages[lightboxIndex]?.attribute_value}
              alt={`Full view ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Next Arrow */}
          <button
            onClick={nextImage}
            className="absolute right-3 sm:right-6 z-50 text-white p-2 sm:p-3 bg-black/50 hover:bg-black/80 rounded-full border border-white/20 transition"
          >
            <IoIosArrowForward className="size-6 sm:size-8" />
          </button>
        </div>
      )}
    </>
  );
};

export default PropertyGallery;