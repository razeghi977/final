import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";

import "swiper/css";
import "swiper/css/grid";
import "swiper/css/navigation";
import "./styles.css";

import { fetchAzadeh } from "../../../redux/Azadeh/azadehPicture";

const Azadeh = () => {
  const { posts } = useSelector((state) => state.azadeh);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAzadeh());
  }, [dispatch]);

  return (
    <div className="max-w-[1300px] mx-auto">
      <Swiper
        dir="rtl"
        key={posts?.length} // بعد از لود داده‌ها Swiper دوباره محاسبه شود
        slidesPerView={4}
        grid={{ rows: 2, fill: "row" }}
        spaceBetween={10}
        navigation
        modules={[Grid, Navigation]}
        breakpoints={{
          640: { slidesPerView: 5, spaceBetween: 8, grid: { rows: 2, fill: "row" } },
          1024: { slidesPerView: 8, spaceBetween: 12, grid: { rows: 2, fill: "row" } },
        }}
        className="tranch w-full"
      >
        {posts?.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="flex flex-col justify-start items-center gap-2 cursor-pointer w-full">
              <img
                className="lg:w-[100px] lg:h-[100px] w-[48px] h-[48px] object-cover rounded-full"
                src={item.image}
                alt={item.title}
                loading="lazy"
              />
              <span className="font-bold line-clamp-2 text-[11px] lg:text-[13px] font-digikala text-black text-center">
                {item.title}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Azadeh;