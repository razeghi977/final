
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaChevronDown } from "react-icons/fa";
import { fetchlavazemRes } from "../../../redux/lavazemRes/lavazemRes";

const LavazemRes = () => {
  const dispatch = useDispatch();

  const { posts } = useSelector((state) => state.lavazemRes);

  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    dispatch(fetchlavazemRes());
  }, [dispatch]);

  const handleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div dir="rtl" className="w-full">

      {posts.map((item, index) => (
        <div key={item.id ?? index} className="w-full">

          {/* عنوان اصلی و Dropdown */}
          <button
            type="button"
            onClick={() => handleDropdown(index)}
            className="flex items-center justify-between w-full py-3 px-3 text-sm font-bold text-black font-digikala hover:text-red-600 transition-colors"
          >
            <span>{item.titlex}</span>

            {item.dropdown?.length > 0 && (
              <FaChevronDown
                className={`text-xs transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            )}
          </button>

          {/* زیرمجموعه‌ها */}
          {openIndex === index && item.dropdown?.length > 0 && (
            <div className="flex flex-col pr-6 pb-2">

              {item.dropdown.map((child, childIndex) => (
                <a
                  key={`${child.id}-${childIndex}`}
                  href={child.link}
                  className="py-2 text-xs text-black font-digikala hover:text-red-600 transition-colors"
                >
                  {child.title}
                </a>
              ))}

            </div>
          )}

        </div>
      ))}

    </div>
  );
};

export default LavazemRes;
