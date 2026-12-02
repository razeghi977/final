import { useEffect, useState } from "react";
import { FiMoreHorizontal } from "react-icons/fi";
import {
  FaArrowLeft,
  FaTimes,
  FaStar,
  FaChevronUp,
  FaCoins,
  FaStore,
  FaBullhorn,
  FaBook,
  FaTruck,
  FaCreditCard,
  FaTools,
} from "react-icons/fa";

// لبخند دیجی‌کالا
const Smile = ({ className = "text-white", size = 26 }) => (
  <svg
    width={size}
    height={size * 0.5}
    viewBox="0 0 40 20"
    fill="none"
    className={className}
  >
    <path
      d="M3 4c4 10 30 10 34 0"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

const topItems = [
  { id: 1, title: "تحویل ۳ ساعته", icon: <FaTruck size={20} /> },
  { id: 2, title: "دیجی‌کارت", icon: <FaCreditCard size={20} /> },
  { id: 3, title: "دیجی‌کالا سرویس", icon: <FaTools size={20} /> },
];

const services = [
  {
    id: 1,
    title: "اشتراک پلاس",
    color: "#a21caf",
    icon: <FaStar size={22} className="text-white" />,
  },
  {
    id: 2,
    title: "وام بانکی، اعتبار خرید",
    color: "#1d1dff",
    icon: <FaChevronUp size={22} className="text-white" />,
  },
  {
    id: 3,
    title: "طلا و نقره دیجیتال",
    color: "#0f9d8a",
    icon: <FaCoins size={22} className="text-white" />,
  },
  {
    id: 4,
    title: "دیجی‌استایل",
    color: "#111111",
    icon: <span className="text-lg font-black text-white">DS</span>,
  },
  {
    id: 5,
    title: "در دیجی‌کالا بفروش",
    desc: "با فروش در دیجی‌کالا، کسب و کارتان را به میلیون‌ها خریدار معرفی کنید!",
    color: "#22b8e0",
    icon: <FaStore size={22} className="text-white" />,
  },
  {
    id: 6,
    title: "دیجی‌کالا سرویس",
    desc: "خدمات تخصصی، نصب و تعمیر در محل؛ سریع و مطمئن",
    color: "#1f6f68",
    icon: <Smile />,
  },
  {
    id: 7,
    title: "دیجی‌کالا مهر",
    desc: "همه چیز برای این روزا",
    color: "#10b981",
    icon: <Smile />,
  },
  {
    id: 8,
    title: "همکاری در فروش دیجی‌کالا",
    desc: "کسب درآمد از همکاری در فروش محصولات دیجی‌کالا از طریق تولید محتوا",
    color: "#ef4056",
    icon: <FaBullhorn size={22} className="text-white" />,
  },
  {
    id: 9,
    title: "دیجی‌کالا بیزینس",
    desc: "پلتفرم اختصاصی فروش عمده موبایل و کالای دیجیتال",
    color: "#2f3e75",
    icon: <Smile />,
  },
  {
    id: 10,
    title: "فیدیبو",
    desc: "خرید کتاب و دانلود کتاب الکترونیک",
    color: "#111111",
    icon: <FaBook size={22} className="text-white" />,
  },
];

const MoreServices = () => {
  const [open, setOpen] = useState(false);

  // قفل اسکرول صفحه + بستن با Esc
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {/* دکمه‌ی شما */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex flex-col items-center gap-1"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 font-digikala font-bold text-gray-700">
          <FiMoreHorizontal size={20} />
        </span>
        <span className="text-xs font-bold text-gray-700">بیشتر</span>
      </button>

      {/* مودال */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            dir="rtl"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white font-digikala"
          >
            {/* هدر */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div className="flex items-center gap-2">
                <Smile className="text-red-600" size={24} />
                <h2 className="text-lg font-black text-gray-800">
                  خدمات دیجی‌کالا
                </h2>
              </div>

              <button
                type="button"
                aria-label="بستن"
                onClick={() => setOpen(false)}
                className="btn btn-circle btn-ghost btn-sm text-gray-600"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* بدنه‌ی قابل اسکرول */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              {/* ردیف بالا */}
              <div className="grid grid-cols-3 gap-4 py-5 text-center">
                {topItems.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className="flex flex-col items-center gap-2 text-xs font-bold text-gray-700"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                      {t.icon}
                    </span>
                    {t.title}
                  </button>
                ))}
              </div>

              <p className="mb-4 mt-2 text-sm text-gray-500">
                سرویس‌های گروه دیجی‌کالا
              </p>

              {/* کارت‌ها */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 text-right transition hover:bg-gray-50"
                  >
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.icon}
                    </span>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{s.title}</h3>
                      {s.desc && (
                        <p className="mt-1 text-xs leading-6 text-gray-500">
                          {s.desc}
                        </p>
                      )}
                    </div>

                    <FaArrowLeft className="shrink-0 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MoreServices;