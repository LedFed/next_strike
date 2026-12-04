'use client';

import { useState } from 'react';
// import styles from './ProductGallery.module.scss';

export function ProductGallery({ images = [], rutubeId, productName }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className='gallery'>
      <div className='mainView'>
        {activeTab === 'video' && rutubeId ? (
          <iframe
            src={`https://rutube.ru/play/embed/${rutubeId}/?autoplay=1`}
            title={`Видео: ${productName}`}
            allow="clipboard-write; autoplay"
            allowFullScreen
          />
        ) : (
          <img
            src={`/img/${images[typeof activeTab === 'number' ? activeTab : 0]}`}
            alt={productName}
          />
        )}
      </div>

      <div className='current_carusel'>
        {images.map((img, index) => (
          <button
            key={img}
            type="button"
            onClick={() => setActiveTab(index)}
            className={`${'current_img'} ${activeTab === index ? 'active' : ''}`}
          >
            <img src={`/img/${img}`} alt={`${productName} - фото ${index + 1}`} />
          </button>
        ))}

        {rutubeId && (
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            aria-label="Смотреть видео"
            className={`${'videoBtn'} ${activeTab === 'video' ? 'active' : ''}`}
          >
            <div className='playCircle'>
              <svg viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
