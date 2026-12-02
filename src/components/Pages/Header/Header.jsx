
import { AiOutlineGold, AiOutlineMenu } from "react-icons/ai";
import { FaBasketShopping } from "react-icons/fa6";
import { GoFlame } from "react-icons/go";
import { HiOutlineDotsCircleHorizontal } from "react-icons/hi";
import { IoIosSearch } from "react-icons/io";
import { LuShirt } from "react-icons/lu";
import { PiBellThin } from "react-icons/pi";
import { TbLogin } from "react-icons/tb";
import { TfiShoppingCart } from "react-icons/tfi";

import MegaMenu from "./megaMenu";
import { Link } from "react-router-dom";
import LocationModal from "../Modal-2/LocationModal";
import { useSelector } from "react-redux";

const Header = () => {
  const totalCount = useSelector((state) =>
    state.cart.products.reduce((sum, item) => sum + item.count, 0),
  );

  const navClass =
    "flex items-center gap-1 text-[13px] text-gray-500 font-digikala cursor-pointer hover:border-b-2 hover:border-red-600 whitespace-nowrap";

  return (
    <header
      dir="rtl"
      className="max-w-[1651px] mx-auto bg-white px-3 max-lg:hidden"
    >
      {/* ردیف اول */}
      <div className="flex items-center justify-between h-[72px]">

        {/* گروه لوگو و جستجو */}
        <div className="flex items-center gap-5">

          {/* لوگو */}
          <div className="shrink-0">
            <img
              className="w-[190px] h-[44px] object-contain"
              src={`${import.meta.env.BASE_URL}Images/logo.png`}
              alt="دیجی کالا"
            />
          </div>

          {/* جستجو */}
          <div className="relative w-[470px]">
            <IoIosSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

            <input
              type="search"
              placeholder="جستجو"
              className="w-full h-[50px] px-4 text-[13px] rounded-2xl bg-[#F0F0F1] font-digikala outline-none"
            />
          </div>

        </div>

        {/* گروه آیکون ها در سمت چپ */}
        <div className="flex items-center gap-5 shrink-0">

          {/* سبد خرید */}
          <Link to="/kala" className="relative">
            <TfiShoppingCart className="w-6 h-6 cursor-pointer" />

            {totalCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-600 text-white rounded-full min-w-5 h-5 px-1 flex items-center justify-center text-xs">
                {totalCount}
              </span>
            )}
          </Link>

          {/* خط جداکننده */}
          <div className="h-8 border-r border-gray-200"></div>

          {/* ورود */}
          <div className="relative">
            <TbLogin className="w-5 h-5 absolute right-2 top-1/2 -translate-y-1/2" />

            <button className="btn btn-md pr-8 font-bold font-digikala text-[13px]">
              ورود | ثبت نام
            </button>
          </div>

          {/* اعلان */}
          <PiBellThin className="w-6 h-6 cursor-pointer" />

        </div>

      </div>

      {/* ردیف دوم */}
      <nav className="flex items-center justify-between h-[42px]">

        {/* منوهای سمت راست */}
        <div className="flex items-center gap-4">

          {/* دسته بندی */}
          <div className="flex items-center gap-2">

            <AiOutlineMenu />

            <div className="group/raz relative">

              <div className="font-digikala text-[13px] text-black cursor-pointer hover:border-b-2 hover:border-red-600 whitespace-nowrap">
                دسته بندی کالاها
              </div>

              {/* مگا منو */}
              <div className="hidden group-hover/raz:block absolute top-full right-0 z-50 bg-gray-100">
                <MegaMenu />
              </div>

            </div>

          </div>

          <div className="border-r border-gray-300 h-5"></div>

          <div className={navClass}>
            <HiOutlineDotsCircleHorizontal />
            شگفت انگیز ها
          </div>

          <div className={navClass}>
            <FaBasketShopping />
            سوپرمارکت
          </div>

          <div className={navClass}>
            <AiOutlineGold />
            طلا و نقره دیجیتال
          </div>

          <div className={navClass}>
            <GoFlame />
            پرفروش ترین ها
          </div>

          <div className={navClass}>
            <LuShirt />
            دیجی استایل
          </div>

          <div className={navClass}>
            دردیجی کالا بفروشید!
          </div>

        </div>

        {/* موقعیت مکانی سمت چپ */}
        <div className="shrink-0">
          <LocationModal onConfirm={(loc) => console.log(loc)} />
        </div>

      </nav>

    </header>
  );
};

export default Header;
