import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  HiOutlineHome,
  HiOutlineViewGrid,
  HiOutlineShoppingCart,
  HiOutlineChat,
  HiOutlineUserCircle,
} from "react-icons/hi";
import ResponsiveMega from "../ResponsiveMega/responsiveMega";

const items = [
  { id: 1, to: "/", label: "خانه", icon: HiOutlineHome },
  { id: 2, to: "/categories", label: "دسته‌بندی", icon: HiOutlineViewGrid },
  { id: 3, to: "/kala", label: "سبد خرید", icon: HiOutlineShoppingCart },
  { id: 4, to: "/support", label: "پیام‌ها", icon: HiOutlineChat },
  { id: 5, to: "/profile", label: "پروفایل", icon: HiOutlineUserCircle },
];

const BottomNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const products = useSelector((state) => state.cart.products);
  const totalCount = products.reduce((sum, item) => sum + item.count, 0);

  return (
    <>
      <nav
        dir="rtl"
        className="md:hidden fixed bottom-3 right-3 left-3 z-50 flex items-center justify-around bg-white rounded-2xl shadow-xl border border-gray-200 px-4 py-3"
      >
        {items.map((item) => {
          const Icon = item.icon;

          if (item.id === 2) {
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                onClick={() => setMenuOpen(!menuOpen)}
                className={`relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl transition-colors duration-200 ${
                  menuOpen ? "bg-neutral-900 text-white" : "text-gray-700"
                }`}
              >
                <Icon className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px]" />
              </button>
            );
          }

          return (
            <NavLink
              key={item.id}
              to={item.to}
              end
              aria-label={item.label}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl transition-colors duration-200 ${
                  isActive && !menuOpen
                    ? "bg-neutral-900 text-white"
                    : "text-gray-700"
                }`
              }
            >
              <Icon className="w-[22px] h-[22px] sm:w-[26px] sm:h-[26px]" />

              {item.id === 3 && totalCount > 0 && (
                <span className="absolute top-0 right-0 min-w-[16px] h-[16px] px-1 bg-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalCount.toLocaleString("fa-IR")}
                </span>
              )}
            </NavLink>
          );
        })}
        {menuOpen && (
          <div
            dir="rtl"
            className="absolute bottom-full right-0 mb-3 z-40 w-full bg-white rounded-2xl shadow-xl border border-gray-200 p-4 max-h-[75vh] overflow-y-auto scrollbar-hide leading-14"
          >
            <ResponsiveMega />
          </div>
        )}
      </nav>
    </>
  );
};

export default BottomNav;
