import React from 'react';
import MovieCard from './MovieCard';
import SkeletonCard from './SkeletonCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

export const MovieRow = ({ title, movies = [], loading = false }) => {
  if (loading) {
    return (
      <div className="py-6 space-y-4 px-4 md:px-8">
        <h3 className="text-lg md:text-xl font-bold tracking-tight text-white/90 border-l-4 border-vamPrimary pl-2.5">
          {title}
        </h3>
        <div className="flex gap-4 overflow-hidden py-2">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (movies.length === 0) return null;

  return (
    <div className="py-6 space-y-4 px-4 md:px-8 relative group/row">
      {/* Category Title */}
      <h3 className="text-lg md:text-xl font-bold tracking-tight text-white/90 border-l-4 border-vamPrimary pl-2.5 transition-colors group-hover/row:text-vamSecondary">
        {title}
      </h3>

      {/* Swiper Slider */}
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          navigation
          grabCursor={true}
          spaceBetween={16}
          slidesPerView="auto"
          className="!overflow-visible py-4"
          breakpoints={{
            320: {
              slidesPerView: 'auto',
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 'auto',
              spaceBetween: 12,
            },
            768: {
              slidesPerView: 'auto',
              spaceBetween: 16,
            }
          }}
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id} className="!w-auto">
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MovieRow;
