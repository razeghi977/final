import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchtwoPicture1 } from "../../../redux/twopicture1/twoPicture1";
import { addToCart } from "../../../redux/cart/cartSlice";
const toNum = (v) => Number(String(v).replace(/[^\d]/g, ""));

const TwoPicture1 = () => {
  const { posts } = useSelector((state) => state.twoPicture1);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchtwoPicture1());
  }, [dispatch]);
  const handkik = (item) => {
    dispatch(
      addToCart({
        id: `twoPicture1-${item.id}`,
        image: item.image,
        title: item.title,
        price: toNum(item.price),
      }),
    );
  };
  return (
    <div className="flex lg:gap-7 max-sm:flex-wrap gap-2 mx-auto justify-center mt-10 ">
      {posts?.map((item) => (
        <div  onClick={() => handkik(item)} key={item.id} className="">
          <div>
            <img className="lg:w-[650px] lg:h-[247px] w-[340px] sm:w-[400px] sm:h-[200px] h-[150px] object-cover rounded-[10px]" src={item.image} alt={item.title} />
          </div>
          <div className="mb-6"><img src={item.price} alt="" /></div>
        </div>
      ))}
    </div>
  );
};

export default TwoPicture1;
