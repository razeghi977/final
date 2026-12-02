import { toFarsiDigits } from "../../../digits/digits";
import {
  TbTruckDelivery,
  TbCashBanknote,
  TbHeadset,
  TbTruckReturn,
  TbRosetteDiscountCheck,
} from "react-icons/tb";
import {
  FaInstagram,
  FaXTwitter,
  FaLinkedin,
  FaCirclePlay,
  FaShieldHalved,
  FaChevronUp,
  FaGooglePlay,
  FaAndroid,
  FaApple,
  FaEllipsis,
  FaRegFaceSmile,
} from "react-icons/fa6";
const features = [
{ img: `${import.meta.env.BASE_URL}Images/digikala-1.webp`, text: "امکان تحویل اکسپرس" },
 {  img: `${import.meta.env.BASE_URL}Images/digikala-2.webp`, text: "امکان پرداخت در محل" },
  {  img: `${import.meta.env.BASE_URL}Images/digikala-3.webp`, text: "۷ روز هفته، ۲۴ ساعته" },
  {  img: `${import.meta.env.BASE_URL}Images/digikala-4.webp`, text: "هفت روز ضمانت بازگشت کالا" },
  {  img: `${import.meta.env.BASE_URL}Images/digikala-5.webp`, text: "ضمانت اصل بودن کالا" },
];

const columns = [
  {
    title: "با دیجی‌کالا",
    links: [
      "اتاق خبر دیجی‌کالا",
      "فروش در دیجی‌کالا",
      "فرصت‌های شغلی",
      "گزارش تخلف در دیجی‌کالا",
      "تماس با دیجی‌کالا",
      "درباره دیجی‌کالا",
    ],
  },
  {
    title: "خدمات مشتریان",
    links: [
      "پاسخ به پرسش‌های متداول",
      "رویه‌های بازگرداندن کالا",
      "شرایط استفاده",
      "حریم خصوصی",
      "گزارش باگ",
    ],
  },
  {
    title: "راهنمای خرید از دیجی‌کالا",
    links: ["نحوه ثبت سفارش", "رویه ارسال سفارش", "شیوه‌های پرداخت"],
  },
];

const socials = [
  { Icon: FaShieldHalved, label: "ایتا" },
  { Icon: FaCirclePlay, label: "آپارات" },
  { Icon: FaLinkedin, label: "لینکدین" },
  { Icon: FaXTwitter, label: "ایکس" },
  { Icon: FaInstagram, label: "اینستاگرام" },
];

const apps = [
  { Icon: FaGooglePlay, text: "بازار" },
  { Icon: FaAndroid, text: "مایکت" },
  { Icon: FaApple, text: "سیب‌اپ" },
  { Icon: FaEllipsis, text: "" },
];

const Footer = () => {
  return (
    <footer dir="rtl" className="font-digikala hidden md:block lg:max-w-[1900px] px-6 pb-6">
      {/* لوگو و تلفن */}
      <div className="flex items-start justify-between pt-4">
        <div>
          <img
            src={`${import.meta.env.BASE_URL}Images/logo.png`}
            className="w-[195px] h-[30px] object-contain"
            alt="دیجی‌کالا"
          />
          <div className="flex items-center gap-3 text-[13px] text-[#3f4064] mt-3">
            <p>
              تلفن پشتیبانی |{" "}
              <bdi dir="ltr">{toFarsiDigits("021-6193000")}</bdi>
            </p>
            <span className="text-gray-300">|</span>
            <bdi dir="ltr">{toFarsiDigits("021-91000100")}</bdi>
            <span className="text-gray-300">|</span>
            <p>۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم</p>
          </div>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 text-[12px] text-gray-500 cursor-pointer hover:bg-gray-50"
        >
          <FaChevronUp size={10} />
          بازگشت به بالا
        </button>
      </div>

      {/* مزیت‌ها */}
      <div className="flex justify-around max-w-[1500px] mx-auto mt-14">
        {features.map(({ img, text }) => (
          <div
            key={text}
            className="flex flex-col items-center gap-3 cursor-pointer"
          >
            <img
              src={img}
              alt={text}
              className="w-[40px] h-[40px] object-contain"
            />
            <p className="text-[11px] text-[#3f4064]">{text}</p>
          </div>
        ))}
      </div>

      {/* ستون‌ها */}
      <div className="flex justify-between mt-12">
        <div className="flex gap-[140px]">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[14px] font-bold text-[#3f4064] mb-4">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-4">
                {col.links.map((link) => (
                  <li
                    key={link}
                    className="text-[13px] text-[#62666d] cursor-pointer hover:text-[#ef394e]"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="w-[310px]">
          <h3 className="text-[14px] font-bold text-[#3f4064] mb-4">
            همراه ما باشید!
          </h3>
          <div className="flex justify-between mb-8">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="text-gray-400 hover:text-[#ef394e]"
              >
                <Icon size={30} />
              </a>
            ))}
          </div>

          <h3 className="text-[13px] font-bold text-[#3f4064] mb-4">
            با ثبت ایمیل، از جدیدترین تخفیف‌ها باخبر شوید
          </h3>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="ایمیل شما"
              className="flex-1 h-[44px] bg-[#f0f0f1] rounded-lg px-4 text-[13px] outline-none"
            />
            <button className="h-[44px] px-5 rounded-lg bg-[#e0e0e2] text-white text-[13px] cursor-pointer">
              ثبت
            </button>
          </div>
        </div>
      </div>

      {/* نوار دانلود اپلیکیشن */}
      <div className="flex items-center justify-between bg-[#3d4a6b] rounded-lg px-5 py-3 mt-10">
        <div className="flex items-center gap-4">
          <div className="w-[44px] h-[44px] bg-[#ef394e] rounded-lg flex items-center justify-center text-white">
            <FaRegFaceSmile size={24} />
          </div>
          <p className="text-white text-[16px] font-bold">
            دانلود اپلیکیشن دیجی‌کالا
          </p>
        </div>

        <div className="flex items-center gap-3">
          {apps.map(({ Icon, text }, i) => (
            <div
              key={i}
              className="h-[40px] min-w-[80px] bg-white rounded-md flex items-center justify-center gap-2 px-3 text-[12px] text-[#3f4064] cursor-pointer"
            >
              <Icon size={16} />
              {text}
            </div>
          ))}
        </div>
      </div>

      <hr className="mt-6 border-gray-200" />
    </footer>
  );
};

export default Footer;
