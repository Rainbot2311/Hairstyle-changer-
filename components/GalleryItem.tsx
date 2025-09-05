import React from 'react';
import type { GalleryStyle } from '../data/galleryStyles';

interface GalleryItemProps {
    style: GalleryStyle;
    onSelect: (style: GalleryStyle) => void;
}

export const GalleryItem: React.FC<GalleryItemProps> = ({ style, onSelect }) => {
    return (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group transition-transform duration-300 hover:-translate-y-2">
            <img className="w-full h-56 object-cover" src={style.imageUrl} alt={style.name} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex flex-col justify-end">
                <h4 className="text-white font-bold text-lg">{style.name}</h4>
            </div>
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onClick={() => onSelect(style)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition"
                >
                    Try this Style
                </button>
            </div>
        </div>
    );
};
