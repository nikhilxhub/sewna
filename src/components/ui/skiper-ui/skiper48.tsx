import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import type { AutoplayOptions } from "swiper/types"; // Import Swiper types

// Import Swiper styles
// @ts-ignore
// import "swiper/modules/pagination";
// @ts-ignore
import "swiper/css/navigation";
// @ts-ignore
import "swiper/css";

// Define the type for a single image object
type ImageItem = {
  src: string;
};

// Define the interface for the component's props
interface CarouselProps {
  images: ImageItem[];
  autoplay?: boolean | AutoplayOptions; // Can be a boolean or a config object
  loop?: boolean;
  showPagination?: boolean;
  showNavigation?: boolean;
  spaceBetween?: number;
}

export const Carousel_002: React.FC<CarouselProps> = ({
  images,
  autoplay,
  loop,
  showPagination,
  showNavigation,
  spaceBetween = 30,
}) => {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      autoplay={
        autoplay
          ? typeof autoplay === "object"
            ? autoplay
            : { delay: 2500, disableOnInteraction: false }
          : false
      }
      loop={loop}
      pagination={showPagination ? { clickable: true } : false}
      navigation={showNavigation}
      spaceBetween={spaceBetween}
      centeredSlides={true}
      slidesPerView={1}
      className="w-full h-full"
    >
      {images.map((img, index) => (
        <SwiperSlide key={index}>
          <div
            className="w-full h-full bg-cover bg-center rounded-lg shadow-lg"
            style={{ backgroundImage: `url(${img.src})` }}
          ></div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};