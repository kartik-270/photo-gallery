import React, { memo } from 'react';

const PhotoCard = memo(({ photo, isFavourite, onToggleFavourite }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg group flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={`https://picsum.photos/id/${photo.id}/400/400`}
          alt={`Photo by ${photo.author}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <button
          onClick={() => onToggleFavourite(photo)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-colors group/heart"
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-6 w-6 transition-colors ${
              isFavourite ? 'fill-red-500 text-red-500' : 'fill-none text-gray-600 group-hover/heart:text-red-400'
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={isFavourite ? "0" : "2"}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm font-medium text-gray-500 mb-1">Author</p>
        <p className="text-lg font-bold text-gray-900 truncate">{photo.author}</p>
      </div>
    </div>
  );
});

export default PhotoCard;
