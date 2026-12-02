import { FaCar } from "react-icons/fa6";
import { GiSmartphone, GiSproutDisc } from "react-icons/gi";
import { ImWrench } from "react-icons/im";
import { LiaPencilRulerSolid } from "react-icons/lia";
import {
  LuHeart,
  LuLaptop,
  LuPillBottle,
  LuRefrigerator,
  LuShirt,
  LuTent,
} from "react-icons/lu";
import { MdOutlineDevices } from "react-icons/md";
import { RiJewelryLine } from "react-icons/ri";
import { TbSofa } from "react-icons/tb";
import Mobile from "./mobile";
import Laptop from "./laptop";
import Digital from "./digital";
import Lvazem from "./lvazem";



const MegaMenu = () => {
  return (
<ul className="hidden group-hover/raz:block relative w-40 bg-gray-100">
      <div className="group/jaz">
        <div className="flex">
          <div className=" text-gray-700 group-hover/jaz:text-red-600 group-hover/jaz:bg-white ">
            <GiSmartphone />
          </div>
          <li className="h-11  font-digikala font-bold text-[13px] w-full text-gray-700 group-hover/jaz:text-red-600 group-hover/jaz:bg-white ">
            <a href="#">موبایل</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/jaz:block">
              <Mobile />
            </div>
          </li>
        </div>
      </div>
      <div className="group/baz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/baz:text-red-700 group-hover/baz:bg-white">
            <LuLaptop />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/baz:text-red-700 group-hover/baz:bg-white">
            <a href="#">لپ تاپ</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1000px] bg-white shadow-lg group-hover/baz:block">
              <Laptop/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/taz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/taz:text-red-700 group-hover/taz:bg-white">
            <MdOutlineDevices />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/taz:text-red-700 group-hover/taz:bg-white ">
            <a href="#">کالای دیجیتال</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/taz:block">
              <Digital/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/yaz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/yaz:text-red-700 group-hover/yaz:bg-white">
            <LuRefrigerator />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/yaz:text-red-700 group-hover/yaz:bg-white ">
            <a href="#">لوازم خانگی برقی</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[900px] bg-white shadow-lg group-hover/yaz:block">
              <Lvazem/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/paz">
        <div className="flex">
          <div className=" text-gray-700 group-hover/paz:text-red-700 group-hover/paz:bg-white">
            <GiSproutDisc />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/paz:text-red-700 group-hover/paz:bg-white">
            <a href="#">محصولات بومی ومحلی</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/paz:block">
              <Mobile />
            </div>
          </li>
        </div>
      </div>
      <div className="group/iaz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/iaz:text-red-700 group-hover/iaz:bg-white">
            <TbSofa />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/iaz:text-red-700 group-hover/iaz:bg-white">
            <a href="#">خانه و آشپزخانه</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1000px] bg-white shadow-lg group-hover/iaz:block">
              <Laptop/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/waz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/waz:text-red-700 group-hover/waz:bg-white">
            <LuHeart />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/waz:text-red-700  group-hover/waz:bg-white">
            <a href="#">آرایشی و بهداشتی</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/waz:block">
              <Digital/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/faz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/faz:text-red-700 group-hover/faz:bg-white">
            <LuShirt />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/faz:text-red-700 group-hover/faz:bg-white">
            <a href="#">مد و پوشاک</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[900px] bg-white shadow-lg group-hover/faz:block">
              <Lvazem/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/oaz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/oaz:text-red-700 group-hover/oaz:bg-white">
            <RiJewelryLine />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/oaz:text-red-700 group-hover/oaz:bg-white ">
            <a href="#">طلا و نقره</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/oaz:block">
              <Mobile />
            </div>
          </li>
        </div>
      </div>
      <div className="group/uaz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/uaz:text-red-700 group-hover/uaz:bg-white">
            <FaCar />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/uaz:text-red-700 group-hover/uaz:bg-white">
            <a href="#">خودرو و موتورسیکلت</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1000px] bg-white shadow-lg group-hover/uaz:block">
              <Laptop/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/aaz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/aaz:text-red-700 group-hover/aaz:bg-white">
            <LuPillBottle />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/aaz:text-red-700 group-hover/aaz:bg-white ">
            <a href="#">سلامت و پزشکی</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/aaz:block">
              <Digital/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/maz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/maz:text-red-700 group-hover/maz:bg-white">
            <ImWrench />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/maz:text-red-700 group-hover/maz:bg-white">
            <a href="#">ابزارآلات و تجهیزات</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/maz:block">
              <Digital/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/zaz">
        <div className="flex">
          <div className=" text-gray-700 group-hover/zaz:text-red-700 group-hover/zaz:bg-white">
            <LiaPencilRulerSolid />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/zaz:text-red-700 group-hover/zaz:bg-white">
            <a href="#">کتاب و هنر</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[900px] bg-white shadow-lg group-hover/zaz:block">
              <Lvazem/>
            </div>
          </li>
        </div>
      </div>
      <div className="group/naz" >
        <div className="flex">
          <div className=" text-gray-700 group-hover/naz:text-red-700 group-hover/naz:bg-white">
            <LuTent />
          </div>
          <li className="h-11 font-digikala font-bold text-[13px] w-full text-gray-700  group-hover/naz:text-red-700 group-hover/naz:bg-white">
            <a href="#">ورزش و سفر</a>
            <div className="absolute right-full top-0 z-50 hidden h-full w-[1100px] bg-white shadow-lg group-hover/naz:block">
              <Mobile />
            </div>
          </li>
        </div>
      </div>
    </ul>
  );
};

export default MegaMenu;
