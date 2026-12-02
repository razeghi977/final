import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchShegeft } from "../../../redux/Shegheft/shegheftSlice";
import { addToCart } from "../../../redux/cart/cartSlice";

// "385,000" -> 385000   و   "90%" -> 90
const toNum = (v) => Number(String(v).replace(/[^\d]/g, ""));
const fa = (v) => toNum(v).toLocaleString("fa-IR");

const Shegeft = () => {
  const { posts } = useSelector((state) => state.shegeft);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchShegeft());
  }, [dispatch]);

  const handleAdd = (item) => {
    dispatch(
      addToCart({
        id: `auto-${item.id}`,
        description: item.description,
        image: item.image,
        discount: toNum(item.discount),
        oldprice: toNum(item.oldprice),
        realprice: toNum(item.realprice),
        price: toNum(item.realprice),
        color: "",
      }),
    );
  };

  return (
    <div
      dir="rtl"
      className="lg:max-w-[1300px] mx-3 lg:mx-auto mt-9 bg-[#D42D4E] rounded-[8px] py-3 px-2 lg:py-4 lg:px-3 overflow-hidden"
    >
      <Swiper
        slidesPerView={4}
        spaceBetween={6}
        modules={[Navigation]}
        navigation
        breakpoints={{
          640: { slidesPerView: 5, spaceBetween: 8 },
          1024: { slidesPerView: "auto", spaceBetween: 12 },
        }}
        className="shegeft-swiper"
      >
        {/* اسلاید اول: بنر قرمز */}
        <SwiperSlide className="lg:!w-[180px] !h-auto">
          <div className="h-full w-full flex flex-col items-center justify-center gap-2 lg:gap-3 text-white lg:py-4">
            <img
              src="/Images/shegheft-logo-1.webp"
              className="!w-[36px] !h-[30px] lg:!w-[64px] lg:!h-[54px] !object-contain"
              alt=""
            />
            <img
              src="/Images/shegheft-logo-2.webp"
              className="hidden lg:block lg:!w-[126px] lg:!h-[64px] !object-contain"
              alt=""
            />
            <span className="font-bold text-[10px] lg:text-lg">۰۶ : ۳۱ : ۱۰</span>
            <button className="hidden lg:block bg-white text-black text-[13px] font-digikala rounded-lg px-4 py-2">
              مشاهده همه
            </button>
          </div>
        </SwiperSlide>

        {/* کارت‌های محصول */}
        {posts?.map((item) => (
          <SwiperSlide key={item.id} className="lg:!w-[185px] !h-auto">
            <div
              onClick={() => handleAdd(item)}
              className="bg-white rounded-lg p-2 lg:p-3 w-full flex flex-col cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.description}
                className="!w-full !h-[80px] lg:!h-[160px] !object-contain"
              />

              <p className="text-[10px] lg:text-[13px] font-digikala text-right mt-1 lg:mt-2 line-clamp-2 min-h-[28px] lg:min-h-[40px]">
                {item.description}
              </p>

              <div className="flex items-center justify-between mt-1 lg:mt-3">
                <span className="bg-red-600 text-white text-[9px] lg:text-xs rounded-full px-1.5 lg:px-2 py-0.5">
                  {fa(item.discount)}٪
                </span>
                <del className="hidden lg:block text-gray-400 text-xs">
                  {fa(item.oldprice)}
                </del>
              </div>

              <div className="font-bold text-[11px] lg:text-[15px] font-digikala text-left mt-1">
                {fa(item.realprice)}
                <span className="hidden lg:inline text-xs mr-1">تومان</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Shegeft;