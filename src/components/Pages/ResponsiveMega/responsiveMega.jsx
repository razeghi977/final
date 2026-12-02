import { FaCar } from "react-icons/fa";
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
import { useState } from "react";
import MobileRes from "../mobileRes/mobileRes";
import LaptopRes from "../laptopRes/laptopRes";
import DigitalRes from "../digitalRes/digitalRes";
import LavazemRes from "../lavazemRes/lavazemRes";
const ResponsiveMega = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [laptopOpen, setlaptopOpen] = useState(false);
  const [digitalOpen, setdigitalOpen] = useState(false);
  const [lavazemOpen,setlavazemOpen]  = useState(false);
  const [yathOpen,setyathOpen] = useState(false)
  const [zalOpen,setzalOpen] = useState(false)
  const [sofiOpen,setsofiOpen]=useState(false)
  const [umiOpen,setumiOpen]=useState(false)
  const [kiriOpen,setkiriOpen]=useState(false)
  const [salamatOpen,setsalamatOpen]=useState(false)
  const [abzarOpen,setabzarOpen]= useState(false)
  const [ketabOpen,setketabOpen]=useState(false)
  const [varzeshOpen,setvarzeshOpen]=useState(false)
  return (
    <div className="w-full">
      <ul className="flex flex-col">
        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <GiSmartphone className=" mr-4 text-xl" />
            موبایل
          </button>
          {mobileOpen && <MobileRes />}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setlaptopOpen(!laptopOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LuLaptop className="mr-4 text-xl" />
            لپ تاپ
          </button>
        </li>
        {laptopOpen && <LaptopRes />}

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setdigitalOpen(!digitalOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <MdOutlineDevices className="mr-5 text-xl" />
            کالای دیجیتال
          </button>
        </li>
        {digitalOpen && <DigitalRes />}

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setlavazemOpen(!lavazemOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LuRefrigerator className="mr-5 text-xl" />
            لوازم خانگی برقی
          </button>
        </li>
        {lavazemOpen && <LavazemRes/>}

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setyathOpen(!yathOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <TbSofa className="mr-5 text-xl" />
            خانه و آشپزخانه
          </button>
          {yathOpen && <MobileRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setzalOpen(!zalOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LuHeart className="mr-5 text-xl" />
            آرایشی بهداشتی
          </button>
          {zalOpen && <LaptopRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setsofiOpen(!sofiOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LuShirt className="mr-5 text-xl" />
            مد و پوشاک
          </button>
          {sofiOpen && <digitalRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setumiOpen(!umiOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <RiJewelryLine className="mr-5 text-xl" />
            طلا و نقره
          </button>
          {umiOpen&&<LavazemRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setkiriOpen(!kiriOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <FaCar className="mr-5 text-xl" />
            خودرو و موتورسیکلت
          </button>
          {kiriOpen && <MobileRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setsalamatOpen(!salamatOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LuPillBottle className="mr-5 text-xl" />
            سلامت و پزشکی
          </button>
          {salamatOpen && <LaptopRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setabzarOpen(!abzarOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <ImWrench className="mr-5 text-xl" />
            ابزارآلات و تجهیزات
          </button>
          {abzarOpen && <DigitalRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full border-b border-gray-100 flex flex-col hover:text-red-600">
          <button
            type="button"
            onClick={() => setketabOpen(!ketabOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LiaPencilRulerSolid className="mr-5 text-xl" />
            کتاب و هنر
          </button>
          {ketabOpen && <LavazemRes/>}
        </li>

        <li className="font-bold font-digikala text-[12px] leading-10 w-full flex flex-col hover:text-red-600 ">
          <button
            type="button"
            onClick={() => setvarzeshOpen(!varzeshOpen)}
            className="flex flex-col items-start gap-2 text-right w-full"
          >
            <LuTent className="mr-5 text-xl" />
            ورزش و سفر
          </button>
          {varzeshOpen&&<MobileRes/>}
        </li>
      </ul>
    </div>
  );
};

export default ResponsiveMega;
