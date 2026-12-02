import { useState } from "react";
const FooterMenu = () => {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3,setOpen3]=useState(false);
  const [open4,setOpen4]=useState(false);
  return (
    <div dir="rtl" className="md:hidden px-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between py-3 sm:py-4 sm:text-[15px] font-bold border-b border-gray-200"
      >
        <span className="font-digikala font-bold">با دیجی‌کالا</span>
        <span
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {open && (
        <ul className="flex flex-col gap-3 py-3 text-[13px] text-gray-600">
          <li className="font-digikala">اتاق خبر دیجی‌کالا</li>
          <li className="font-digikala">فرصت‌های شغلی</li>
          <li className="font-digikala">گزارش تخلف</li>
        </ul>
      )}
      <button
        onClick={() => setOpen2(!open2)}
        className="w-full flex justify-between py-3 sm:py-4  sm:text-[15px] font-bold border-b border-gray-200"
      >
        <span className="font-digikala font-bold">خدمات مشتریان</span>
        <span
          className={`transition-transform duration-300 ${open2 ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {open2 && (
        <ul className="flex flex-col gap-3 py-3 text-[13px] text-gray-600">
          <li className="font-digikala">پاسخ به پرسش های متداول</li>
          <li className="font-digikala">رویه های بازگرداندن کالا</li>
          <li className="font-digikala">شرایط استفاده</li>
          <li className="font-digikala">حریم خصوصی</li>
          <li className="font-digikala">گزارش باگ</li>
        </ul>
      )}
      <button
        onClick={() => setOpen3(!open3)}
        className="w-full flex justify-between py-3 sm:py-4 sm:text-[15px] font-bold border-b border-gray-200"
      >
        <span className="font-digikala font-bold">راهنمای خرید از دیجی کالا</span>
        <span
          className={`transition-transform duration-300 ${open3 ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {open3 && (
        <ul className="flex flex-col gap-3 py-3 text-[13px] text-gray-600">
          <li className="font-digikala">نحوه ثبت سفارش</li>
          <li className="font-digikala">رویه ارسال سفارش</li>
          <li className="font-digikala">شیوه های پرداخت</li>
        </ul>
      )}
       <button
        onClick={() => setOpen4(!open4)}
        className="w-full flex justify-between py-3 sm:py-4 sm:text-[15px] font-bold border-b border-gray-200"
      >
        <span className="font-digikala font-bold">شرکای تجاری</span>
        <span
          className={`transition-transform duration-300 ${open4 ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {open4 && (
        <ul className="flex flex-col gap-3 py-3 text-[13px] text-gray-600">
          <li className="font-digikala">دیجی پی</li>
          <li className="font-digikala">دیجی استایل</li>
          <li className="font-digikala">دیجی کلاب</li>
        </ul>
      )}
    </div>
  );
};
export default FooterMenu;
