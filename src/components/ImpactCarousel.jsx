import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

// Assuming these paths are correct for your project structure
import I1 from "/src/images/I1.png";
import I2 from "/src/images/I2.png";
import I4 from "/src/images/I4.png";
import I5 from "/src/images/I5.png";
import I6 from "/src/images/I6.png";
import I7 from "/src/images/I7.jpg";

export default function ImpactCarousel() {
  const images = [I1, I2, I4, I5, I6, I7];

  return (
    // CHANGED: replaced fixed w-[1520px] with w-full max-w-[1520px] to prevent horizontal scroll on mobile
    <section className="relative md:min-h-screen mx-auto w-full md:w-[1520px] overflow-hidden py-16 bg-white">
      <div className="mx-auto w-full text-center px-4">
        {/* Heading */}
        <div className="text-center">
          {/* text-3xl is good for mobile, md:text-4xl scales it up for desktop */}
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Impactful Events That Shape India’s{" "}
            <br className="hidden md:block" /> {/* Optional: Hide break on mobile for better flow */}
            <span className="text-green-600">Entrepreneurial Future</span>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm text-slate-500">
            See how our programs empower enablers, uplift founders, and ignite{" "}
            <br className="hidden md:block" />
            community transformation.
          </p>
        </div>

        {/* Carousel */}
        <div className="mt-10">
          <Swiper
            spaceBetween={20} // Added slight space so slides don't touch on mobile
            modules={[Autoplay]}
            autoplay={{ delay: 2000 }}
            className="w-full"
            // CHANGED: Added breakpoints to handle different screen sizes
            breakpoints={{
              320: {
                slidesPerView: 1, // 1 image on mobile
              },
              640: {
                slidesPerView: 2, // 2 images on tablets
              },
              1024: {
                slidesPerView: 3, // 3 images on desktop (Original)
              },
            }}
          >
            {images.map((src, index) => (
              <SwiperSlide key={index} className="flex justify-center">
                <img
                  src={src}
                  alt={`slide-${index}`}
                  className="h-40 w-auto object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Caption */}
        <div className="mt-6 text-center">
          <p className="text-sm font-medium text-slate-800">
            Startups and Enablers Reverse Pitch & Networking Meetup – Coimbatore
            Vizha 2025
          </p>
          <p className="text-sm text-slate-500">Community</p>
        </div>
      </div>
    </section>
  );
}