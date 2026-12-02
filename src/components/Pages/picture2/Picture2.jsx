import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchpicture2 } from "../../../redux/picture2/picture2Slice";
import { addToCart } from "../../../redux/cart/cartSlice";
const toNum = (v) => Number(String(v).replace(/[^\d]/g, ""));

const Picture2 = () => {
  const { posts } = useSelector((state) => state.picture2);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchpicture2());
  }, [dispatch]);
  const handbik = (item) => {
    dispatch(
      addToCart({
        id: `picture2-${item.id}`,
        image: item.image,
        title: item.title,
        price: toNum(item.price),
      }),
    );
  };
  return (
    <div className=" grid grid-cols-2 lg:grid-cols-4 max-w-[1300px] mx-auto gap-3 lg:gap-4 px-3 mt-10 ">
      {posts?.map((item) => {
        return (
          <div key={item.id} onClick={() => handbik(item)}>
            <div>
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto rounded-xl object-cover cursor-pointer"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Picture2;
