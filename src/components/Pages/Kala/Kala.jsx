import { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../../../redux/cart/cartSlice";

import {
  removeFromCart,
  increase,
  decrease,
} from "../../../redux/cart/cartSlice";
import { placeOrder } from "../../../redux/userSlice/userSlice";

import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingBag,
  FaArrowLeft,
  FaShieldAlt,
} from "react-icons/fa";

const formatPrice = (price) =>
  new Intl.NumberFormat("fa-IR").format(Number(price) || 0);
const unitPrice = (item) => Number(item.price ?? item.realprice) || 0;

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => (
  <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0 sm:flex-row">
    <div className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-50 sm:w-32">
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>

    <div className="flex flex-1 flex-col justify-between gap-4">
      <div>
        <h3 className="font-bold text-gray-800">
          {item.title || item.description}
        </h3>

        {item.color && (
          <p className="mt-2 text-sm text-gray-500">رنگ: {item.color}</p>
        )}

        <p className="mt-3 font-bold text-red-600">
          {formatPrice(unitPrice(item))} تومان
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-2">
          <button
            type="button"
            aria-label="افزایش تعداد"
            onClick={onIncrease}
            className="btn btn-circle btn-xs border-0 bg-red-50 text-red-600"
          >
            <FaPlus />
          </button>

          <span className="min-w-5 text-center font-bold">
            {formatPrice(item.count)}
          </span>

          <button
            type="button"
            aria-label="کاهش تعداد"
            onClick={onDecrease}
            className="btn btn-circle btn-xs border-0 bg-gray-100 text-gray-600"
          >
            <FaMinus />
          </button>
        </div>

        <button
          type="button"
          onClick={onRemove}
          className="btn btn-ghost btn-sm gap-2 text-red-500"
        >
          <FaTrash />
          حذف محصول
        </button>
      </div>

      <div className="text-sm text-gray-500">
        قیمت کل این محصول:
        <span className="mr-2 font-bold text-gray-800">
          {formatPrice(unitPrice(item) * item.count)} تومان
        </span>
      </div>
    </div>
  </div>
);

const Kala = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

const handleCheckout = () => {
  dispatch(placeOrder({ items: products, total: totalPrice }));
  dispatch(clearCart());
  navigate("/profile");
};
  
  const products = useSelector((state) => state.cart.products);

  const { totalCount, totalPrice } = useMemo(
    () => ({
      totalCount: products.reduce((sum, item) => sum + item.count, 0),
      totalPrice: products.reduce(
        (sum, item) => sum + unitPrice(item) * item.count,
        0,
      ),
    }),
    [products],
  );

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f5f6f8] px-4 py-10 font-digikala"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-800 md:text-3xl">
              سبد خرید من
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              محصولات انتخاب شده توسط شما
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <FaShoppingBag size={22} />
          </div>
        </div>

        {products.length === 0 ? (
          <div className="card rounded-3xl bg-white shadow-sm">
            <div className="card-body items-center py-20 text-center">
              <FaShoppingBag size={40} className="text-gray-400" />

              <h2 className="text-xl font-bold text-gray-800">
                سبد خرید شما خالی است!
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                هنوز محصولی به سبد خرید اضافه نکرده‌اید.
              </p>

              <Link
                to="/"
                className="btn mt-4 border-0 bg-red-600 text-white hover:bg-red-700"
              >
                بازگشت به فروشگاه
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="card rounded-3xl bg-white shadow-sm">
                <div className="card-body gap-5 p-4 md:p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-gray-800">
                      کالاهای شما
                    </h2>

                    <span className="badge badge-error badge-outline">
                      {formatPrice(totalCount)} کالا
                    </span>
                  </div>

                  {products.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onIncrease={() => dispatch(increase(item.id))}
                      onDecrease={() => dispatch(decrease(item.id))}
                      onRemove={() => dispatch(removeFromCart(item.id))}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="card sticky top-5 rounded-3xl bg-white shadow-sm">
              <div className="card-body p-5">
                <h2 className="text-lg font-black text-gray-800">
                  خلاصه سفارش
                </h2>

                <div className="my-4 space-y-4">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>تعداد کالاها</span>
                    <span className="font-bold text-gray-800">
                      {formatPrice(totalCount)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-500">
                    <span>قیمت محصولات</span>
                    <span className="font-bold text-gray-800">
                      {formatPrice(totalPrice)} تومان
                    </span>
                  </div>

                  <div className="divider my-1"></div>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-800">
                      مبلغ قابل پرداخت
                    </span>

                    <span className="text-lg font-black text-red-600">
                      {formatPrice(totalPrice)}
                      <span className="mr-1 text-xs">تومان</span>
                    </span>
                  </div>
                </div>  

                <button
                  type="button"
                  className="btn h-14 w-full rounded-xl border-0 bg-red-600 text-base font-bold text-white hover:bg-red-700"
                  onClick={handleCheckout}
                >
                  تکمیل سفارش
                  <FaArrowLeft />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <FaShieldAlt className="text-green-600" />
                  خرید امن و مطمئن
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Kala;
