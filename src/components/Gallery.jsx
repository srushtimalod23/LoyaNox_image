import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  {
    id: 1,
    image: "src/assets/img1.png",
    title: "Ornament Vase",
    subtitle: "Modern",
  },
  {
    id: 2,
    image: "src/assets/img2.png",
    title: "Ornament Vase",
    subtitle: "Modern",
  },
  {
    id: 3,
    image: "src/assets/img3.png",
    title: "Ornament Vase",
    subtitle: "Modern",
  },
  {
    id: 4,
    image: "src/assets/img4.png",
    title: "Ornament Vase",
    subtitle: "Modern",
  },
  {
    id: 5,
    image: "src/assets/img5.png",
    title: "Ornament Vase",
    subtitle: "Modern",
  },
];

export default function Gallery() {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50">
      <div className="relative">
        {/* Main Slider */}
        <Swiper
          modules={[Thumbs, Navigation]}
          thumbs={{ swiper: thumbsSwiper }}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          className="w-[280px]"
        >
          {images.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative w-[220px] h-[290px] mx-auto rounded-[3rem] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10" />

                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm">{item.subtitle}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbnail Slider */}
        <Swiper
  modules={[Thumbs, Pagination]}
  onSwiper={setThumbsSwiper}
  slidesPerView={3}
  centeredSlides={true}
  spaceBetween={15}
  watchSlidesProgress
  pagination={{
    type: "fraction",
  }}
  className="w-[280px] h-[130px] mt-4"
>
          {images.map((item) => (
  <SwiperSlide key={item.id}>
    <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden mx-auto cursor-pointer">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover"
      />
    </div>
  </SwiperSlide>
))}
        </Swiper>

        {/* Navigation Buttons */}
        <button className="next-btn absolute right-0 bottom-0 z-50">
          <ChevronRight size={28} />
        </button>

        <button className="prev-btn absolute left-0 bottom-0 z-50">
          <ChevronLeft size={28} />
        </button>
      </div>
    </div>
  );
}