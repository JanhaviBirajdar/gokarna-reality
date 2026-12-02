'use client';

import React, { useState } from 'react';
import { PropertyImage, PropertyVideo } from '@/lib/types';
import { Video, Image as ImageIcon } from 'lucide-react';

interface PropertyMediaGalleryProps {
  title: string;
  images: PropertyImage[];
  videos: PropertyVideo[];
}

export function PropertyMediaGallery({ title, images, videos }: PropertyMediaGalleryProps) {
  const safeImages = images.length > 0 ? images : [{ url: '/images/hero-pune-aerial.jpg', caption: title }];
  const [activeType, setActiveType] = useState<'image' | 'video'>('image');
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main Display */}
      <div className="relative aspect-[16/9] bg-forest-950 rounded-sm overflow-hidden border border-ivory-300 shadow-card">
        {activeType === 'video' && videos[activeIndex] ? (
          <video
            src={videos[activeIndex].url}
            controls
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={safeImages[activeIndex]?.url || safeImages[0].url}
            alt={safeImages[activeIndex]?.caption || title}
            className="w-full h-full object-cover"
          />
        )}

        {activeType === 'image' && safeImages[activeIndex]?.caption && (
          <div className="absolute bottom-0 inset-x-0 bg-forest-950/75 text-ivory-100 text-xs px-4 py-2.5">
            {safeImages[activeIndex].caption}
          </div>
        )}
      </div>

      {/* Thumbnails & Video Switcher */}
      <div className="flex flex-wrap items-center gap-3">
        {safeImages.map((img, idx) => (
          <button
            key={`img-${idx}`}
            type="button"
            onClick={() => {
              setActiveType('image');
              setActiveIndex(idx);
            }}
            className={`relative w-24 h-16 rounded-sm overflow-hidden border-2 transition-all ${
              activeType === 'image' && activeIndex === idx
                ? 'border-gold-500 ring-1 ring-gold-500'
                : 'border-ivory-300 opacity-75 hover:opacity-100'
            }`}
          >
            <img src={img.url} alt={`${title} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            <span className="absolute bottom-1 right-1 bg-forest-950/75 text-ivory-100 p-0.5 rounded-sm">
              <ImageIcon className="w-3 h-3" />
            </span>
          </button>
        ))}

        {videos.map((vid, idx) => (
          <button
            key={`vid-${idx}`}
            type="button"
            onClick={() => {
              setActiveType('video');
              setActiveIndex(idx);
            }}
            className={`px-3.5 h-16 rounded-sm border-2 flex items-center gap-2 text-xs font-semibold transition-all ${
              activeType === 'video' && activeIndex === idx
                ? 'border-gold-500 bg-forest-900 text-ivory-100'
                : 'border-ivory-300 bg-ivory-50 text-forest-950 hover:border-gold-500'
            }`}
          >
            <Video className="w-4 h-4 text-gold-500" />
            <span>{vid.title || `Property Video ${idx + 1}`}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

