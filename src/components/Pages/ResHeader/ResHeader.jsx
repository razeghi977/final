import { FaRegBell } from "react-icons/fa";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ResHeader = () => {
  const navigate = useNavigate();
  const products = useSelector((state) => state.cart.products);
  const totalCount = products.reduce((sum, item) => sum + item.count, 0);
  return (
    <div
      dir="rtl"
      className="flex items-center gap-2 sm:gap-3 lg:hidden w-full px-2 sm:px-4 py-3"
    >
      {/* کادر جستجو (سمت راست، تمام فضای باقی‌مانده) */}
      <input
        type="text"
        placeholder="جستجو"
        className="flex-1 min-w-0 h-[42px] sm:h-[50px] px-3 text-[12px] sm:text-[13px] rounded-xl sm:rounded-2xl bg-gray-300 font-digikala outline-none"
      />

      {/* گروه آیکون‌ها (سمت چپ): زنگ، بعد سبد */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* زنگ */}
        <button
          type="button"
          aria-label="اعلان‌ها"
          className="p-1 cursor-pointer"
        >
          <FaRegBell className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px]" />
        </button>

        {/* سبد خرید */}
        <button
          type="button"
          aria-label="سبد خرید"
          onClick={() => navigate("/kala")}
          className="relative p-1 cursor-pointer"
        >
          <HiOutlineShoppingCart className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px]" />
          {totalCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] sm:min-w-[18px] sm:h-[18px] px-1 bg-orange-600 text-white text-[10px] sm:text-[11px] font-bold rounded-full flex items-center justify-center">
              {totalCount.toLocaleString("fa-IR")}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default ResHeader;
