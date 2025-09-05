import React from 'react';
import { galleryStyles } from '../data/galleryStyles';
import type { GalleryStyle } from '../data/galleryStyles';
import { GalleryItem } from './GalleryItem';

interface StyleGalleryProps {
    onStyleSelect: (style: GalleryStyle) => void;
}

export const StyleGallery: React.FC<StyleGalleryProps> = ({ onStyleSelect }) => {
    return (
        <div>
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-200">Choose a Style to Try On</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {galleryStyles.map((style) => (
                    <GalleryItem key={style.id} style={style} onSelect={onStyleSelect} />
                ))}
            </div>
        </div>
    );
};
