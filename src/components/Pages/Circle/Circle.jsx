import { FiMoreHorizontal } from "react-icons/fi";
import MoreServices from "../Modal-1/MoreServices";

const Circle = () => {
  return (
    <div className="flex lg:flex-wrap  justify-items-start lg:justify-center px-9 gap-3 object-contain lg:gap-[70px] mt-9 overflow-x-auto [scrollbar-width:none]! [&::-webkit-scrollbar]:hidden!">
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-1.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px]">
          به زودی
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-2.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          اشتراک پلاس
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-3.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          وام بانکی
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-4.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          طلاونقره دیجیتال
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-5.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          دیجی استایل
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-6.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          جلوتر از حراج
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-7.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1  text-gray-700 font-bold font-digikala text-[9px] lg:text-[12px] text-center">
          سکه ات را بفروش!
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-8.png`} className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          دیجی کوین
        </p>
      </div>
       <div className="w-[72px] shrink-0 items-center flex flex-col">
        <img src={`${import.meta.env.BASE_URL}Images/image-9.png`}className="w-[48px] h-[48px] object-contain lg:w-[52px] lg:h-[52px]" alt="" />
        <p className="pt-1 text-gray-700 font-bold font-digikala text-[10px] lg:text-[12px] text-center">
          سوپر مارکت
        </p>
      </div>
      <MoreServices/>
    </div>
  );
};

export default Circle;
