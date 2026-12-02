import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchIcons } from "../../../redux/Icons/iconsSlice";

const HeaderIcons = () => {
  const { posts } = useSelector((state) => state.icons);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchIcons());
  }, [dispatch]);
  return (
    <div className=" flex overflow-x-auto border border-gray-300 [scrollbar-width:none]! [&::-webkit-scrollbar]:hidden! lg:hidden ">
      {posts?.map((item) => (
        <div className="px-5" key={item.id}>
          <div className="w-[40px] h-[40px] "><img src={item.image} alt="" /></div>
          <div className="text-black text-[10px]">{item.title}</div>
        </div>
      ))}
   </div>
  );
};

export default HeaderIcons;
