import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import ImageLightbox from "./ImageLightbox";

interface GalleryImage {
  id: string;
  image_url: string;
  caption?: string | null;
  display_order: number;
}

interface ProjectImageGalleryProps {
  mainImage?: string | null;
  galleryImages: GalleryImage[];
  projectTitle: string;
}

const ProjectImageGallery = ({ mainImage, galleryImages, projectTitle }: ProjectImageGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Combine main image with gallery images
  const allImages = [
    ...(mainImage ? [{ image_url: mainImage, caption: projectTitle }] : []),
    ...galleryImages.sort((a, b) => a.display_order - b.display_order).map((img) => ({
      image_url: img.image_url,
      caption: img.caption,
    })),
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  if (allImages.length === 0) {
    return (
      <div className="w-full h-64 bg-muted flex items-center justify-center">
        <p className="text-muted-foreground">No images available</p>
      </div>
    );
  }

  return (
    <>
      {/* Main Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-muted relative group cursor-pointer"
        onClick={() => openLightbox(0)}
      >
        <img
          src={allImages[0].image_url || "/placeholder.svg"}
          alt={projectTitle}
          className="w-full max-h-[70vh] object-contain mx-auto"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-background/90 rounded-full p-3">
            <ZoomIn className="h-6 w-6 text-foreground" />
          </div>
        </div>
        {allImages.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
            +{allImages.length - 1} more
          </div>
        )}
      </motion.div>

      {/* Thumbnail Grid */}
      {allImages.length > 1 && (
        <div className="container mx-auto px-4 mt-6">
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
            {allImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer group ${
                  index === 0 ? "ring-2 ring-accent" : ""
                }`}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.image_url}
                  alt={image.caption || `Gallery image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <ZoomIn className="h-4 w-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <ImageLightbox
        images={allImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
};

export default ProjectImageGallery;
