import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { IoLocationOutline } from "react-icons/io5";
import { FaTimes, FaSearch } from "react-icons/fa";
import { iranCities } from "./iranCities";

// نرمال‌سازی حروف فارسی/عربی برای جستجو
const norm = (s) =>
  s
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\s\u064B-\u065F]/g, "")
    .toLowerCase();

// پین قرمز روی نقشه (بدون نیاز به فایل تصویر)
const pinIcon = L.divIcon({
  className: "",
  iconSize: [0, 0],
  iconAnchor: [0, 0],
  html: `
    <div style="position:absolute;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;">
      <div style="background:#1d6fe8;color:#fff;font-size:12px;font-weight:700;padding:4px 12px;border-radius:999px;white-space:nowrap;margin-bottom:2px;">
        موقعیت تحویل سفارش
      </div>
      <svg width="28" height="38" viewBox="0 0 24 32" fill="#ef4056">
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z"/>
        <circle cx="12" cy="12" r="4.5" fill="#fff"/>
      </svg>
    </div>`,
});

const LocationModal = ({ onConfirm }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showList, setShowList] = useState(false);
  const [selected, setSelected] = useState(iranCities[0]); // تهران
  const [savedName, setSavedName] = useState("");

  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const results = useMemo(() => {
    const q = norm(query);
    if (!q) return [];
    return iranCities.filter((c) => norm(c.name).includes(q)).slice(0, 8);
  }, [query]);

  const goToCity = (city) => {
    setSelected(city);
    setQuery(city.name);
    setShowList(false);
    mapRef.current?.flyTo([city.lat, city.lng], 12, { duration: 1.2 });
    markerRef.current?.setLatLng([city.lat, city.lng]);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setShowList(true);

    // اگر دقیقاً نام یک شهر تایپ شد، بلافاصله برو
    const exact = iranCities.find((c) => norm(c.name) === norm(value));
    if (exact) goToCity(exact);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && results[0]) {
      e.preventDefault();
      goToCity(results[0]);
    }
  };

  // ساخت نقشه هنگام باز شدن مودال
  useEffect(() => {
    if (!open || !mapEl.current) return;

    const map = L.map(mapEl.current, { zoomControl: false }).setView(
      [selected.lat, selected.lng],
      12,
    );
    L.control.zoom({ position: "bottomleft" }).addTo(map);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap",
    }).addTo(map);

    const marker = L.marker([selected.lat, selected.lng], {
      icon: pinIcon,
      draggable: true,
    }).addTo(map);

    map.on("click", (e) => marker.setLatLng(e.latlng));

    mapRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // قفل اسکرول صفحه و بستن با Esc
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

  const handleConfirm = () => {
    const pos = markerRef.current?.getLatLng();
    setSavedName(selected.name);
    onConfirm?.({ city: selected.name, lat: pos?.lat, lng: pos?.lng });
    setOpen(false);
  };

  return (
    <>
      {/* کد خودتان */}
      <div className="flex relative" onClick={() => setOpen(true)}>
        <div className="pt-1  p-2 text-gray-400 absolute right-[560px]">
          <IoLocationOutline />
        </div>
        <div className="mr-[590px] font-digikala text-[13px] text-gray-500  hover:border-b-2 hover:border-red-600 cursor-pointer hover:w-fit">
          {savedName || "موقعیت مکانی"}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            dir="rtl"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl bg-white p-6 font-digikala"
          >
            {/* هدر */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-black text-gray-800">
                  انتخاب موقعیت مکانی
                </h2>
                <p className="mt-2 text-xs text-gray-500">
                  برای تحویل به‌موقع سفارش، موقعیت را دقیق انتخاب کنید.
                </p>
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

            <div className="my-4 border-t border-gray-100" />

            {/* نقشه + جستجو */}
            <div className="relative isolate h-[400px] overflow-hidden rounded-xl">
              <div ref={mapEl} dir="ltr" className="h-full w-full" />

              <div className="absolute inset-x-4 top-4 z-[1000]">
                <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-md">
                  <FaSearch className="text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setShowList(true)}
                    placeholder="جستجوی استان و شهر ..."
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>

                {showList && query && (
                  <ul className="mt-2 max-h-56 overflow-y-auto rounded-xl bg-white shadow-md">
                    {results.length === 0 ? (
                      <li className="px-4 py-3 text-sm text-gray-500">
                        شهری پیدا نشد
                      </li>
                    ) : (
                      results.map((c) => (
                        <li key={c.name}>
                          <button
                            type="button"
                            onClick={() => goToCity(c)}
                            className="flex w-full items-center gap-2 px-4 py-3 text-right text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <IoLocationOutline className="text-gray-400" />
                            {c.name}
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                )}
              </div>
            </div>

            {/* دکمه‌ی ثبت */}
            <button
              type="button"
              onClick={handleConfirm}
              className="mt-5 h-12 w-full rounded-xl bg-[#ef4056] font-bold text-white hover:bg-[#d93a4e]"
            >
              ثبت موقعیت مکانی
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default LocationModal;