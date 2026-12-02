import { useEffect, useMemo } from "react";
import { FaChevronLeft } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { fetchDigitals } from "../../../redux/Digital/digitalSlice";

const Digital = () => {
  const { pists, error, loading } = useSelector((state) => state.digital);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchDigitals());
  }, [dispatch]);

  const sortedPists = useMemo(
    () => [...(pists || [])].sort((a, b) => Number(a.id) - Number(b.id)),
    [pists],
  );

  return (
    <div
      dir="ltr"
      className="mobile-scroll h-full w-full overflow-y-auto bg-white"
    >
      <div dir="rtl" className="p-4">
        {loading && <p className="text-gray-500">در حال بارگذاری...</p>}
        {error && <p className="text-red-600">{String(error)}</p>}

        <div className="columns-4 gap-x-6">
          {sortedPists.map((item) => (
            <div key={item.id} className="mb-6 break-inside-avoid">
              <a
                href={item.link}
                className="flex items-center gap-1 text-[13px] font-bold text-red-600"
              >
                <div className="text-red-600 flex items-center text-[19px]">
                  |
                </div>
                <div className="flex items-center text-black hover:text-red-600 font-bold w-90 text-[14px] font-digikala leading-5">
                  {item.titlex}
                  <FaChevronLeft className="text-[10px]" />
                </div>
              </a>

              <ul className="mt-2 space-y-1 font-digikala text-[15px] font-bold  leading-5 text-gray-500">
                {item.dropdown?.map((sub, index) => (
                  <li key={`${sub.id}-${index}`}>
                    <a href={sub.link} className="hover:text-gray-800">
                      {sub.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Digital;
