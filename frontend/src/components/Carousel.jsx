import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Carousel({ images }) {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) return null;
  if (images.length === 1) return <img src={images[0]} alt="Hero" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />;

  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  return (
    <div className="carousel">
      <button className="carousel-btn prev" onClick={prev}><ChevronLeft size={24} /></button>
      <img src={images[current]} alt="Hero" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <button className="carousel-btn next" onClick={next}><ChevronRight size={24} /></button>
      <div className="carousel-indicators">
        {images.map((_, i) => (
          <div key={i} className={`indicator ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </div>
  );
}
