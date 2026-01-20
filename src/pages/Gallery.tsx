/*
import { useState } from "react";
import LightboxGallery from "@/components/gallery/LightboxGallery";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import galleryData from "@/data/gallery.json";

const categories = [
  { id: "all", name: "All Photos" },
  { id: "farm", name: "Farm" },
  { id: "production", name: "Production" },
  { id: "results", name: "Results" },
  { id: "application", name: "Application" },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const headerSection = useScrollAnimation();
  const filterSection = useScrollAnimation();

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">

        <div 
          ref={headerSection.ref}
          className={`text-center mb-10 ${
            headerSection.isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Gallery
          </h1>
          <p className="text-muted-foreground">
            Farm photos, products, and results
          </p>
        </div>

        <div 
          ref={filterSection.ref}
          className={`flex flex-wrap justify-center gap-2 mb-10 ${
            filterSection.isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                activeFilter === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div
          className="animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <LightboxGallery
            items={galleryData}
            activeFilter={activeFilter}
          />
        </div>

      </div>
    </div>
  );
};

export default Gallery;
*/
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

/**
 * IMPORTANT:
 * Use ONLY valid image links:
 * - Cloudinary
 * - Google Drive thumbnail links
 * - GitHub raw links
 */
const images: string[] = [

  "https://drive.google.com/thumbnail?id=1C-eRRJ7-oXv0PH67KPssougZFTvRKuPN&sz=w800",
  "https://drive.google.com/thumbnail?id=1toavMm5ngIXO0QVaTzAvtC5vAbWbv_TZ&sz=w800",
  "https://drive.google.com/thumbnail?id=1fjD_o2q1v5Z6vZ2KPDXH_0aQ4xBTnYxs&sz=w800",
  "https://invadeagro.com/wp-content/uploads/2025/07/indian-farmer-spraying-pesticide-cotton-field-scaled-1.jpg",
  "https://drive.google.com/thumbnail?id=1QkAcv_kbXMyzK4JSMAhs3a_tofC2A6Gc&sz=w800",
  "https://drive.google.com/thumbnail?id=1N2PtvfBOTvHjeUmDnVzd5WCmQ_el1nit&sz=w800",
  "https://drive.google.com/thumbnail?id=13U8-mVd7vjjNzW4o9G3F5M_ROsAsQxhj&sz=w800",
  "https://drive.google.com/thumbnail?id=1LOakQgbKZ1GLnoCbr2ENiZ-Bj6Wif0SU&sz=w800",
  "https://drive.google.com/thumbnail?id=1FezJLqqe0cLHybthB39TBtqehKzZTU5M&sz=w800",
  "https://drive.google.com/thumbnail?id=1u_hoSZysvH-hXA2J9Z4XCiMVLsyC8Th5&sz=w800",
  "https://www.isaaa.org/kc/cropbiotechupdate/files/images/113202172951AM.jpg",
  "https://drive.google.com/thumbnail?id=1Uf6sYjYhaUPZ3BiWfvucIExdTwhfkmek&sz=w800",
  
];

const Gallery = () => {
  const headerSection = useScrollAnimation();

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">

        {/* Header */}
        <div
          ref={headerSection.ref}
          className={`text-center mb-10 ${
            headerSection.isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Gallery
          </h1>
          <p className="text-muted-foreground">
            Farm photos, products, and results
          </p>
        </div>

        {/* Simple Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative aspect-square rounded-xl overflow-hidden bg-muted"
            >
              <img
                src={src}
                alt={`Gallery image ${index + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/600x600?text=Image+Not+Available";
                }}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Gallery;

