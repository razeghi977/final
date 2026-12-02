import { useState } from "react";
import {
  HiOutlineTruck,
  HiOutlineTag,
  HiOutlineSupport,
  HiOutlineBell,
  HiOutlineChevronRight,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const initialMessages = [
  {
    id: 1,
    icon: HiOutlineTruck,
    title: "سفارش شما ارسال شد",
    text: "سفارش شما تحویل پیک شد و به‌زودی به دستتان می‌رسد.",
    time: "۱۰ دقیقه پیش",
    read: false,
  },
  {
    id: 2,
    icon: HiOutlineTag,
    title: "تخفیف ویژه شگفت‌انگیز",
    text: "تا ۴۰٪ تخفیف روی لوازم آرایشی و بهداشتی، فقط تا امشب.",
    time: "۲ ساعت پیش",
    read: false,
  },
  {
    id: 3,
    icon: HiOutlineSupport,
    title: "پاسخ پشتیبانی",
    text: "درخواست شما بررسی شد. اگر سوال دیگری دارید همین‌جا بپرسید.",
    time: "دیروز",
    read: true,
  },
  {
    id: 4,
    icon: HiOutlineBell,
    title: "به دیجی‌کالا خوش آمدید",
    text: "برای اولین خرید خود کد تخفیف دریافت کنید.",
    time: "۳ روز پیش",
    read: true,
  },
];

const Messages = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(initialMessages);

  const unreadCount = messages.filter((m) => !m.read).length;

  const markAsRead = (id) => {
    setMessages(
      messages.map((m) => (m.id === id ? { ...m, read: true } : m)),
    );
  };

  const markAllAsRead = () => {
    setMessages(messages.map((m) => ({ ...m, read: true })));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 font-digikala pb-28">
      {/* هدر */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-3 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="بازگشت"
            onClick={() => navigate(-1)}
            className="p-1"
          >
            <HiOutlineChevronRight className="w-6 h-6" />
          </button>
          <h1 className="font-bold text-[15px] sm:text-[17px]">پیام‌ها</h1>
          {unreadCount > 0 && (
            <span className="bg-orange-600 text-white text-[11px] font-bold rounded-full px-2 py-0.5">
              {unreadCount.toLocaleString("fa-IR")}
            </span>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            className="text-[12px] sm:text-[13px] text-sky-600"
          >
            خواندن همه
          </button>
        )}
      </div>

      {/* لیست پیام‌ها */}
      <div className="max-w-3xl mx-auto px-3 sm:px-6 pt-4 flex flex-col gap-3">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500 py-16 text-[13px]">
            پیامی وجود ندارد.
          </p>
        ) : (
          messages.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => markAsRead(m.id)}
                className={`w-full text-right flex gap-3 items-start rounded-2xl p-3 sm:p-4 border transition-colors ${
                  m.read
                    ? "bg-white border-gray-100"
                    : "bg-white border-orange-200"
                }`}
              >
                <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      className={`text-[13px] sm:text-[15px] ${
                        m.read ? "font-medium" : "font-bold"
                      }`}
                    >
                      {m.title}
                    </h2>
                    {!m.read && (
                      <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-orange-600" />
                    )}
                  </div>
                  <p className="mt-1 text-[12px] sm:text-[14px] text-gray-600 leading-6">
                    {m.text}
                  </p>
                  <span className="mt-2 block text-[11px] text-gray-400">
                    {m.time}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Messages;