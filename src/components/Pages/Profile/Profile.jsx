import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  HiOutlineChevronRight,
  HiOutlineChevronLeft,
  HiOutlineUserCircle,
  HiOutlinePencil,
  HiOutlineClock,
  HiOutlineCube,
  HiOutlineTruck,
  HiOutlineCheckCircle,
  HiOutlineReply,
  HiOutlineClipboardList,
  HiOutlineHeart,
  HiOutlineLocationMarker,
  HiOutlineChatAlt,
  HiOutlineBell,
  HiOutlineCreditCard,
  HiOutlineCog,
  HiOutlineLogout,
} from "react-icons/hi";
import {
  login,
  logout,
  updateProfile,
  addToWallet,
  payOrder,
  setOrderStatus,
} from "../../../redux/userSlice/userSlice";

const FA = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (v) => String(v).replace(/\d/g, (d) => FA[d]);
const toEn = (v) => String(v).replace(/[۰-۹]/g, (d) => FA.indexOf(d));
const fmt = (n) => new Intl.NumberFormat("fa-IR").format(Number(n) || 0);

const statusList = [
  { key: "pending", label: "در انتظار پرداخت", icon: HiOutlineClock },
  { key: "processing", label: "در حال پردازش", icon: HiOutlineCube },
  { key: "shipped", label: "ارسال شده", icon: HiOutlineTruck },
  { key: "delivered", label: "تحویل شده", icon: HiOutlineCheckCircle },
  { key: "returned", label: "مرجوعی", icon: HiOutlineReply },
];

const statusLabel = Object.fromEntries(statusList.map((s) => [s.key, s.label]));

const menuItems = [
  { id: 1, label: "سفارش‌های من", icon: HiOutlineClipboardList, to: null },
  { id: 2, label: "لیست علاقه‌مندی‌ها", icon: HiOutlineHeart, to: "/favorites" },
  { id: 3, label: "آدرس‌ها", icon: HiOutlineLocationMarker, to: "/addresses" },
  { id: 4, label: "دیدگاه‌ها و پرسش‌ها", icon: HiOutlineChatAlt, to: "/comments" },
  { id: 5, label: "پیام‌ها", icon: HiOutlineBell, to: "/support" },
  { id: 6, label: "کیف پول و اعتبار", icon: HiOutlineCreditCard, to: "/wallet" },
  { id: 7, label: "تنظیمات حساب", icon: HiOutlineCog, to: "/settings" },
];

const inputClass =
  "w-full h-11 px-3 rounded-xl bg-gray-100 text-[13px] outline-none focus:ring-2 focus:ring-orange-300";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn, name, phone, wallet, orders } = useSelector(
    (state) => state.user,
  );

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [loginForm, setLoginForm] = useState({ name: "", phone: "" });
  const [topup, setTopup] = useState("");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const validPhone = (p) => /^09\d{9}$/.test(toEn(p).trim());

  const openEdit = () => {
    setForm({ name, phone: toFa(phone) });
    setError("");
    setEditing(true);
  };

  const saveProfile = () => {
    if (!form.name.trim()) return setError("نام را وارد کنید.");
    if (!validPhone(form.phone)) return setError("شماره موبایل معتبر نیست.");
    dispatch(updateProfile({ name: form.name.trim(), phone: toEn(form.phone).trim() }));
    setEditing(false);
    setError("");
  };

  const handleLogin = () => {
    if (!validPhone(loginForm.phone)) return setError("شماره موبایل معتبر نیست.");
    dispatch(login({ name: loginForm.name.trim(), phone: toEn(loginForm.phone).trim() }));
    setError("");
  };

  const handleTopup = () => {
    const amount = Number(toEn(topup).replace(/\D/g, ""));
    if (amount > 0) {
      dispatch(addToWallet(amount));
      setTopup("");
    }
  };

  const countOf = (key) => orders.filter((o) => o.status === key).length;

  const shownOrders =
    selected === "all"
      ? orders
      : selected
        ? orders.filter((o) => o.status === selected)
        : [];

  const header = (
    <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-3 sm:px-6 py-3 flex items-center gap-2">
      <button
        type="button"
        aria-label="بازگشت"
        onClick={() => navigate(-1)}
        className="p-1"
      >
        <HiOutlineChevronRight className="w-6 h-6" />
      </button>
      <h1 className="font-bold text-[15px] sm:text-[17px]">حساب کاربری</h1>
    </div>
  );

  /* ---------- حالت خارج‌شده: فرم ورود ---------- */
  if (!isLoggedIn) {
    return (
      <div dir="rtl" className="min-h-screen bg-gray-50 font-digikala pb-28">
        {header}
        <div className="max-w-md mx-auto px-3 sm:px-6 pt-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-3">
            <HiOutlineUserCircle className="w-16 h-16 text-gray-400 mx-auto" />
            <h2 className="text-center font-bold text-[15px]">
              ورود به حساب کاربری
            </h2>
            <input
              value={loginForm.name}
              onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })}
              placeholder="نام (اختیاری)"
              className={inputClass}
            />
            <input
              value={loginForm.phone}
              onChange={(e) => setLoginForm({ ...loginForm, phone: e.target.value })}
              placeholder="شماره موبایل، مثلاً ۰۹۱۲۳۴۵۶۷۸۹"
              inputMode="numeric"
              className={inputClass}
            />
            {error && <p className="text-red-600 text-[12px]">{error}</p>}
            <button
              type="button"
              onClick={handleLogin}
              className="h-11 rounded-xl bg-red-600 text-white font-bold text-[14px]"
            >
              ورود
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- حالت وارد شده ---------- */
  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 font-digikala pb-28">
      {header}

      <div className="max-w-3xl mx-auto px-3 sm:px-6 pt-4 flex flex-col gap-4">
        {/* کارت کاربر */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <HiOutlineUserCircle className="w-14 h-14 sm:w-16 sm:h-16 text-gray-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-[14px] sm:text-[16px] truncate">{name}</h2>
              <p className="mt-1 text-[12px] sm:text-[14px] text-gray-500">
                {toFa(phone)}
              </p>
            </div>
            <button
              type="button"
              aria-label="ویرایش پروفایل"
              onClick={editing ? () => setEditing(false) : openEdit}
              className="shrink-0 w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <HiOutlinePencil className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {editing && (
            <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="نام"
                className={inputClass}
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="شماره موبایل"
                inputMode="numeric"
                className={inputClass}
              />
              {error && <p className="text-red-600 text-[12px]">{error}</p>}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={saveProfile}
                  className="flex-1 h-10 rounded-xl bg-red-600 text-white font-bold text-[13px]"
                >
                  ذخیره
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex-1 h-10 rounded-xl bg-gray-100 text-gray-700 text-[13px]"
                >
                  انصراف
                </button>
              </div>
            </div>
          )}
        </div>

        {/* کیف پول */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[13px] sm:text-[15px] text-gray-600">اعتبار کیف پول</span>
            <span className="font-bold text-[14px] sm:text-[16px]">
              {fmt(wallet)}
              <span className="text-[11px] sm:text-[12px] mr-1">تومان</span>
            </span>
          </div>
          <div className="flex gap-2">
            <input
              value={topup}
              onChange={(e) => setTopup(e.target.value)}
              placeholder="مبلغ افزایش اعتبار (تومان)"
              inputMode="numeric"
              className={inputClass}
            />
            <button
              type="button"
              onClick={handleTopup}
              className="shrink-0 px-4 h-11 rounded-xl bg-neutral-900 text-white text-[13px] font-bold"
            >
              افزایش
            </button>
          </div>
        </div>

        {/* وضعیت سفارش‌ها */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <h3 className="font-bold text-[13px] sm:text-[15px] mb-4">سفارش‌های من</h3>

          <div className="grid grid-cols-5 gap-1">
            {statusList.map((s) => {
              const Icon = s.icon;
              const count = countOf(s.key);
              const active = selected === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSelected(active ? null : s.key)}
                  className={`flex flex-col items-center gap-2 rounded-xl py-2 transition-colors ${
                    active ? "bg-orange-50" : ""
                  }`}
                >
                  <div className="relative">
                    <Icon
                      className={`w-7 h-7 sm:w-8 sm:h-8 ${
                        active ? "text-orange-600" : "text-gray-700"
                      }`}
                    />
                    {count > 0 && (
                      <span className="absolute -top-2 -right-2 min-w-[16px] h-[16px] px-1 bg-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {fmt(count)}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] sm:text-[12px] text-gray-600 text-center leading-4">
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* لیست سفارش‌های انتخاب‌شده */}
          {selected && (
            <div className="mt-4 border-t border-gray-100 pt-4 flex flex-col gap-3">
              {shownOrders.length === 0 ? (
                <p className="text-center text-gray-500 text-[12px] py-4">
                  سفارشی در این وضعیت وجود ندارد.
                </p>
              ) : (
                shownOrders.map((o) => (
                  <div key={o.id} className="rounded-xl border border-gray-100 p-3">
                    <div className="flex items-center justify-between text-[12px] sm:text-[13px]">
                      <span className="text-gray-500">
                        {new Date(o.date).toLocaleDateString("fa-IR")}
                      </span>
                      <span className="font-bold text-orange-600">
                        {statusLabel[o.status]}
                      </span>
                    </div>

                    <ul className="mt-2 flex flex-col gap-1 text-[12px] sm:text-[13px] text-gray-700">
                      {o.items.map((i) => (
                        <li key={i.id} className="flex justify-between gap-2">
                          <span className="truncate">{i.title}</span>
                          <span className="shrink-0">× {fmt(i.count)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="font-bold text-[13px]">
                        {fmt(o.total)} تومان
                      </span>

                      <div className="flex gap-2">
                        {o.status === "pending" && (
                          <button
                            type="button"
                            disabled={wallet < o.total}
                            onClick={() => dispatch(payOrder(o.id))}
                            className="px-3 h-9 rounded-lg bg-red-600 text-white text-[12px] font-bold disabled:bg-gray-300"
                          >
                            {wallet < o.total ? "اعتبار کافی نیست" : "پرداخت از کیف پول"}
                          </button>
                        )}
                        {o.status === "processing" && (
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(setOrderStatus({ id: o.id, status: "shipped" }))
                            }
                            className="px-3 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px]"
                          >
                            ارسال (تست)
                          </button>
                        )}
                        {o.status === "shipped" && (
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(setOrderStatus({ id: o.id, status: "delivered" }))
                            }
                            className="px-3 h-9 rounded-lg bg-green-600 text-white text-[12px] font-bold"
                          >
                            تایید دریافت
                          </button>
                        )}
                        {o.status === "delivered" && (
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(setOrderStatus({ id: o.id, status: "returned" }))
                            }
                            className="px-3 h-9 rounded-lg bg-gray-100 text-gray-700 text-[12px]"
                          >
                            مرجوع کردن
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* منو */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => (item.to ? navigate(item.to) : setSelected("all"))}
                className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-100 last:border-0 text-right"
              >
                <Icon className="w-6 h-6 text-gray-700 shrink-0" />
                <span className="flex-1 text-[13px] sm:text-[15px]">{item.label}</span>
                {!item.to && orders.length > 0 && (
                  <span className="text-[11px] bg-gray-100 text-gray-600 rounded-full px-2 py-0.5">
                    {fmt(orders.length)}
                  </span>
                )}
                <HiOutlineChevronLeft className="w-5 h-5 text-gray-400 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* خروج */}
        <button
          type="button"
          onClick={() => dispatch(logout())}
          className="w-full flex items-center justify-center gap-2 bg-white border border-red-200 text-red-600 rounded-2xl py-3 text-[13px] sm:text-[15px] font-bold"
        >
          <HiOutlineLogout className="w-5 h-5" />
          خروج از حساب کاربری
        </button>
      </div>
    </div>
  );
};

export default Profile;