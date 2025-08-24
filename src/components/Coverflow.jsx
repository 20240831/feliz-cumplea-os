import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Coverflow.css';

// Array con mezcla de imágenes y GIFs en orden intercalado
const mediaFiles = [
  '/img1.jpeg',    // Imagen 1
  '/gif1.gif',     // GIF 1
  '/img2.jpeg',    // Imagen 2
  '/gif2.gif',     // GIF 2
  '/img3.jpeg',    // Imagen 3
  '/gif3.gif',     // GIF 3
  '/img4.jpg',     // Imagen 4 (.jpg)
  '/gif4.gif',     // GIF 4
  '/img5.jpeg',    // Imagen 5
  '/gif5.gif',     // GIF 5
  '/img6.jpeg',    // Imagen 6
  '/img7.jpeg',    // Imagen 7
  '/img8.jpeg',    // Imagen 8
  '/img9.jpeg',    // Imagen 9
  '/img10.jpeg'   // Imagen 10
  
];

// Función para determinar el tipo de medio y texto descriptivo
const getMediaInfo = (src, index) => {
  if (src.includes('.gif')) {
    return { type: 'gif', text: `GIF ${index + 1}` };
  } else if (src.includes('.svg')) {
    return { type: 'svg', text: `Ilustración ${index + 1}` };
  } else if (src.includes('.png')) {
    return { type: 'png', text: `Imagen ${index + 1}` };
  } else {
    return { type: 'image', text: `Recuerdo ${index + 1}` };
  }
};

export default function Coverflow() {
  return (
    <div className="coverflow-container">
      <h2 className="coverflow-title">🎉 Galería de Recuerdos Especiales 🎉</h2>
      
      <div className="coverflow-wrapper">
        <Swiper
          modules={[EffectCoverflow, Pagination, Navigation]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          loop={true}
          speed={800}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{ 
            clickable: true,
            el: '.swiper-pagination',
            dynamicBullets: true
          }}
          coverflowEffect={{
            rotate: 20,
            stretch: 20,
            depth: 150,
            modifier: 1.2,
            slideShadows: true,
          }}
          className="coverflow-swiper"
        >
          {mediaFiles.map((src, index) => {
            const { type, text } = getMediaInfo(src, index);
            
            return (
              <SwiperSlide key={index} className="coverflow-slide">
                <div className="slide-content">
                  <div className={`media-container ${type}`}>
                    <img 
                      src={src} 
                      alt={text}
                      className="media-item"
                      onError={(e) => {
                        console.error('Error loading media:', src);
                        e.target.src = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRkYwMDY2Ii8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIj4KIE1lZGlhIG5vIGVuY29udHJhZG8KPC90ZXh0Pgo8L3N2Zz4=`;
                      }}
                    />
                    {type === 'gif' && <div className="gif-badge">GIF</div>}
                  </div>
                  <div className="slide-number">{text}</div>
                  <div className="media-type">{type.toUpperCase()}</div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <div className="custom-navigation">
          <div className="swiper-button-prev">⏪</div>
          <div className="swiper-pagination"></div>
          <div className="swiper-button-next">⏩</div>
        </div>
      </div>
    </div>
  );
}