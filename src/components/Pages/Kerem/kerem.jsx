import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";

import "swiper/css";
import "swiper/css/navigation";
import "./styles.css";

import { fetchKerem } from "../../../redux/Kerem/keremSlice";
import { addToCart } from "../../../redux/cart/cartSlice";

const toNum = (v) => Number(String(v).replace(/[^\d]/g, ""));
const fa = (v) => toNum(v).toLocaleString("fa-IR");

const Kerem = () => {
  const { posts } = useSelector((state) => state.kerem);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchKerem());
  }, [dispatch]);

  const handRik = (item) => {
    dispatch(
      addToCart({
        id: `kerem-${item.id}`,
        image: item.image,
        title: item.title,
        oldprice: toNum(item.oldprice),
        discount: toNum(item.discount),
        price: toNum(item.price),
      }),
    );
  };

  return (
    <div className="bg-neutral-800 max-w-[1300px] mx-auto rounded-[10px] py-4 px-2 sm:py-6 sm:px-3">
      {/* هدر */}
      <div className="flex items-center justify-between gap-2 mb-4 px-1">
        <h1 className="font-digikala text-[13px] sm:text-[16px] text-white">
          کرم آبرسان و مرطوب کننده
        </h1>
        <button className="btn btn-error btn-xs sm:btn-sm md:btn-md text-white shrink-0">
          مشاهده همه محصولات
        </button>
      </div>

      <Swiper
        slidesPerView={4}
        spaceBetween={8}
        navigation
        modules={[Navigation]}
        className="pixar"
        breakpoints={{
          480: { slidesPerView: 5, spaceBetween: 8 },
          1024: { slidesPerView: 6, spaceBetween: 12 },
        }}
      >
        {posts?.map((item) => (
          <SwiperSlide key={item.id}>
            <div
              onClick={() => handRik(item)}
              className="h-full w-full bg-white rounded-lg p-2 sm:p-3 cursor-pointer flex flex-col text-right"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-[110px] sm:h-[130px] lg:h-[150px] object-contain"
              />

              <p className="line-clamp-2 min-h-[36px] sm:min-h-[44px] mt-2 text-black font-digikala text-[11px] sm:text-[13px]">
                {item.title}
              </p>

              <div className="flex items-center justify-between gap-1 mt-auto pt-2">
                <span className="bg-rose-700 text-white rounded-md text-[10px] sm:text-[12px] px-1.5 sm:px-2 py-0.5">
                  {fa(item.discount)}٪
                </span>
                <del className="text-gray-400 text-[10px] sm:text-[12px] whitespace-nowrap">
                  {fa(item.oldprice)}
                </del>
              </div>

              <div className="font-bold text-[12px] sm:text-[15px] font-digikala text-left mt-2 whitespace-nowrap">
                {fa(item.price)}
                <span className="text-[10px] sm:text-xs mr-1">تومان</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Kerem;