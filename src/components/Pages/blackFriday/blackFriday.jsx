import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "./styles.css";

// import required modules
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlackFriday } from "../../../redux/BlackFriday/blackFriday";
import { addToCart } from "../../../redux/cart/cartSlice";
const toNum = (v) => Number(String(v).replace(/[^\d]/g, ""));
const fa = (v) => toNum(v).toLocaleString("fa-IR");

const BlackFriday = () => {
  const { posts } = useSelector((state) => state.blackFriday);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchBlackFriday());
  }, [dispatch]);

  const hand3 = (item) => {
    dispatch(
      addToCart({
        id: `blackFriday-${item.id}`,
        image: item.image,
        title: item.title,
        oldprice: toNum(item.oldprice),
        discount: toNum(item.discount),
        price: toNum(item.price),
      }),
    );
  };
  return (
    <>
      <div className="bg-black lg:max-w-[1300px] w-full mt-11 py-9 rounded-[10px] mx-auto">
        <div className="flex items-center justify-between gap-2 mb-4 px-1">
        <h1 className="font-digikala text-[13px] sm:text-[16px] text-white">
          تخفیف های روز بلک فرایدی
        </h1>
        <button className="btn btn-info btn-xs sm:btn-sm md:btn-md text-white shrink-0">
          مشاهده همه محصولات
        </button>
      </div>
        <Swiper
          slidesPerView={4}
          spaceBetween={5}
          navigation
          modules={[Navigation]}
          className=" blackfriday  "
          breakpoints={{
            640: { slidesPerView: 5, spaceBetween: 8 },
            1024: { slidesPerView: 8, spaceBetween: 12 },
          }}
        >
          {posts?.map((item) => (
            <SwiperSlide key={item.id} className="!h-auto">
              <div
                onClick={() => hand3(item)}
                className="bg-white rounded-lg p-2 h-full flex flex-col cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[90px] lg:h-[130px] object-contain"
                />

                <div className="font-digikala font-bold text-[11px] lg:text-[13px] text-right mt-2 line-clamp-2 min-h-[32px] lg:min-h-[38px]">
                  {item.title}
                </div>

                <div className="mt-auto pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-500 font-bold text-[11px] lg:text-xs">
                      {fa(item.discount)}%
                    </span>
                    <del className="text-gray-400 text-[10px] lg:text-xs">
                      {fa(item.oldprice)}
                    </del>
                  </div>
                  <div className="text-black font-bold font-digikala text-[12px] lg:text-[14px] text-left mt-1">
                    {fa(item.price)}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};
export default BlackFriday;
