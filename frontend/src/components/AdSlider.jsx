import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/home.css';

const ADS = [
  { id: 1, image: "https://placehold.co/1200x350/1ba06e/ffffff?text=Promo+Awal+Tahun" },
  { id: 2, image: "https://placehold.co/1200x350/2b8a66/ffffff?text=Kosan+Eksklusif" },
  { id: 3, image: "https://placehold.co/1200x350/e0f2f1/1ba06e?text=Diskon+Mahasiswa" }
];

export default function AdSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-slide effect (resets when user interacts manually implicitly by state change)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ADS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % ADS.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + ADS.length) % ADS.length);
  };

  return (
    <div className="ad-slider">
      {ADS.map((ad, index) => (
        <div
          key={ad.id}
          className={`ad-slide ${index === current ? 'active' : ''}`}
        >
          <img src={ad.image} alt="Promo" className="ad-image" />
        </div>
      ))}

      {/* Navigation Arrows */}
      <button className="ad-nav-btn prev" onClick={prevSlide}>
        <ChevronLeft size={24} />
      </button>
      <button className="ad-nav-btn next" onClick={nextSlide}>
        <ChevronRight size={24} />
      </button>

      <div className="ad-indicators">
        {ADS.map((_, index) => (
          <span
            key={index}
            className={`indicator ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
