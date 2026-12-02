import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPicture1 } from "../../../redux/Picture/pictureSlice";
import { addToCart } from "../../../redux/cart/cartSlice";
const toNum = (v) => Number(String(v).replace(/[^\d]/g, ""));

const Picture1 = () => {
  const { posts } = useSelector((state) => state.picture1);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchPicture1());
  }, [dispatch]);

  const handtik = (item) => {
    dispatch(
      addToCart({
        id: `picture1-${item.id}`,
        title: item.title,
        price: toNum(item.price),
        image: item.image,
      }),
    );
  };
  return (
    <div className=" grid grid-cols-2 lg:grid-cols-4 max-w-[1300px] mx-auto gap-3 lg:gap-4 px-3 mt-10 ">
      {posts?.map((item) => {
        return (
          <div key={item.id} onClick={() => handtik(item)}>
            <div>
              <div>
                <img src={item.image} className="w-full  h-auto rounded-xl object-cover cursor-pointer" alt={item.title} />
              </div>
             
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Picture1;
