
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./styles.css";

import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { fetchAuto } from "../../../redux/Auto/autoSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";


import { addToCart } from "../../../redux/cart/cartSlice";

const Auto = () => {
  const { posts } = useSelector((state) => state.auto);

  const dispatch = useDispatch();
  

  useEffect(() => {
    dispatch(fetchAuto());
  }, [dispatch]);

  const handleBannerClick = (item) => {
    const product = {
      id: `auto-${item.id}`,
      title: item.category,
      image: item.link,
      price: Number(item.price),
      color: "",
    };

    dispatch(addToCart(product));
   

    
  };

  return (
    <div className="cover-swiper mx-auto w-full h-auto lg:w-[1600px] px-4 mt-6">
      <Swiper
        spaceBetween={20}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {posts?.map((item) => (
          <SwiperSlide key={item.id}>
            <div
              onClick={() => handleBannerClick(item)}
              className="cursor-pointer"
            >
              <img
                src={item.link}
                alt={item.category}
                className="h-[500px] w-full  object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Auto;
