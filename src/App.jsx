import React, { useState, useMemo, useEffect } from 'react';

const ICON_PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  heart: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  gauge: (
    <>
      <path d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  trash: <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />,
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5M21 12H9" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </>
  ),
  folder: (
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </>
  ),
};

function Icon({ name, className = 'w-5 h-5' }) {
  const filled = name === 'heart-filled';
  const content = ICON_PATHS[filled ? 'heart' : name];
  if (!content) return null;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {content}
    </svg>
  );
}

const BODY_PATHS = {
  van: 'M52 126 L56 64 Q60 50 78 50 L295 50 Q315 52 332 82 L364 94 Q376 98 376 112 L376 126 Z',
  suv: 'M42 126 L46 92 L78 56 Q90 48 112 48 L255 48 Q272 48 292 78 L368 92 Q382 95 384 112 L384 126 Z',
  hatch: 'M58 126 L62 96 L96 58 Q112 48 135 48 L235 48 Q265 48 294 82 L352 94 Q368 98 370 112 L370 126 Z',
  sedan: 'M38 126 L46 96 L118 82 Q158 50 202 50 L256 50 Q282 50 318 82 L376 94 Q388 97 388 112 L388 126 Z',
};

const GLASS_PATHS = {
  van: 'M72 60 L288 60 L318 84 L72 84 Z',
  suv: 'M88 58 L250 58 L280 84 L80 84 Z',
  hatch: 'M105 58 L234 58 L276 84 L96 84 Z',
  sedan: 'M132 82 Q166 57 204 57 L252 57 Q274 57 298 82 Z',
};

function StudioCarImage({
  src,
  alt,
  bodyStyle = 'sedan',
  tintHex = '#111317',
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const style = BODY_PATHS[bodyStyle] ? bodyStyle : 'sedan';
  const showPhoto = Boolean(src) && !imgFailed;
  const tinted = tintHex && tintHex !== '#111317';
  const bodyId = `studio-body-${style}`;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-[#07070a] via-[#0c0e14] to-[#13161f] flex items-center justify-center ${className}`}
    >
      <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[85%] h-24 rounded-full bg-white/[0.06] blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[28%] bg-gradient-to-t from-[#050507] via-white/[0.02] to-transparent" />
      {showPhoto ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center relative z-10 brightness-90 contrast-110 transition-transform duration-500 group-hover:scale-105"
          />
          {tinted && (
            <div
              className="pointer-events-none absolute inset-0 z-10 opacity-20 mix-blend-color"
              style={{ backgroundColor: tintHex }}
            />
          )}
        </>
      ) : (
        <svg
          viewBox="0 0 420 175"
          className="w-[90%] h-auto relative z-10 drop-shadow-[0_18px_22px_rgba(0,0,0,0.95)] transition-transform duration-500 group-hover:scale-105"
          fill="none"
        >
          <defs>
            <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3c4250" />
              <stop offset="48%" stopColor="#1c2028" />
              <stop offset="100%" stopColor="#0c0e12" />
            </linearGradient>
            <linearGradient id="studio-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7c8da1" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#12161e" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <ellipse cx="215" cy="146" rx="155" ry="10" fill="rgba(0,0,0,0.85)" />
          <path
            d={BODY_PATHS[style]}
            fill={`url(#${bodyId})`}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path d={GLASS_PATHS[style]} fill="url(#studio-glass)" />
          {[114, 316].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="128" r="24" fill="#090a0d" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <circle cx={cx} cy="128" r="14" fill="#232730" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            </g>
          ))}
          {tinted && (
            <rect
              x="30"
              y="45"
              width="360"
              height="95"
              fill={tintHex}
              opacity="0.18"
              style={{ mixBlendMode: 'color' }}
            />
          )}
        </svg>
      )}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050507]/80 via-transparent to-black/20" />
    </div>
  );
}

const COLOR_OPTIONS = [
  {
    "name": "Qora Obsidian",
    "hex": "#111317",
    "extra": 0
  },
  {
    "name": "Oq Marvarid",
    "hex": "#e8eaed",
    "extra": 2
  },
  {
    "name": "Kulrang Metallik",
    "hex": "#71717a",
    "extra": 3
  },
  {
    "name": "Shampan Oltin",
    "hex": "#b59a6a",
    "extra": 5
  },
  {
    "name": "To‘q Ko‘k",
    "hex": "#1e3a8a",
    "extra": 4
  }
];

const RENTAL_PRESETS = [
  {
    "days": 1,
    "label": "1 kun",
    "discount": 0
  },
  {
    "days": 3,
    "label": "3 kun",
    "discount": 0.05
  },
  {
    "days": 7,
    "label": "7 kun",
    "discount": 0.1
  },
  {
    "days": 10,
    "label": "10 kun",
    "discount": 0.15
  },
  {
    "days": 15,
    "label": "15 kun",
    "discount": 0.18
  },
  {
    "days": 30,
    "label": "1 oy",
    "discount": 0.25
  }
];

const CATEGORIES = [
  "Hammasi",
  "Ekonom & Komfort",
  "Biznes",
  "Yo'ltanlamas / SUV",
  "Maxsus / Tig'iz"
];

const INITIAL_CARS = [
  {
    "id": "car-matiz",
    "brand": "Chevrolet",
    "model": "Matiz Best",
    "year": 2018,
    "category": "Ekonom & Komfort",
    "bodyStyle": "hatch",
    "baseManualPrice": 15,
    "autoExtraPrice": 5,
    "engine": "1.0L DOHC",
    "fuel": "Benzin / Metan",
    "seats": 5,
    "defaultTransmission": "Mexanika",
    "popularScore": 93,
    "image": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=85",
    "description": "Shahar ichida eng tejamkor va ixcham Chevrolet xetchbeki. Kundalik ish va parkovka uchun qulay."
  },
  {
    "id": "car-spark",
    "brand": "Chevrolet",
    "model": "Spark 4-pozitsiya",
    "year": 2022,
    "category": "Ekonom & Komfort",
    "bodyStyle": "hatch",
    "baseManualPrice": 20,
    "autoExtraPrice": 5,
    "engine": "1.25L DOHC",
    "fuel": "Benzin",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 94,
    "image": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85",
    "description": "Zamonaviy salon va chaqqon boshqaruvga ega ixcham shahar avtomobili."
  },
  {
    "id": "car-nexia3",
    "brand": "Chevrolet",
    "model": "Nexia 3 LTZ",
    "year": 2022,
    "category": "Ekonom & Komfort",
    "bodyStyle": "sedan",
    "baseManualPrice": 22,
    "autoExtraPrice": 6,
    "engine": "1.5L DOHC",
    "fuel": "Benzin / Metan",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 92,
    "image": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85",
    "description": "Keng yukxona va ishonchli 1.5L dvigatelga ega tejamkor oilaviy sedan."
  },
  {
    "id": "car-cobalt",
    "brand": "Chevrolet",
    "model": "Cobalt Midnight Edition",
    "year": 2024,
    "category": "Ekonom & Komfort",
    "bodyStyle": "sedan",
    "baseManualPrice": 25,
    "autoExtraPrice": 6,
    "engine": "1.5L DOHC",
    "fuel": "Benzin / Metan",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 97,
    "image": "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=85",
    "description": "Keng salon, mustahkam yurish qismi va Midnight qora uslubidagi eng ommabop sedan."
  },
  {
    "id": "car-gentra",
    "brand": "Chevrolet",
    "model": "Gentra L-Style Black",
    "year": 2024,
    "category": "Ekonom & Komfort",
    "bodyStyle": "sedan",
    "baseManualPrice": 28,
    "autoExtraPrice": 7,
    "engine": "1.5L DOHC",
    "fuel": "Benzin / Metan",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 98,
    "image": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
    "description": "Yumshoq podveska, lyuk, qora oyna va yuqori qulaylikka ega mashhur Chevrolet sedan."
  },
  {
    "id": "car-onix",
    "brand": "Chevrolet",
    "model": "Onix Premier 2 Turbo",
    "year": 2024,
    "category": "Ekonom & Komfort",
    "bodyStyle": "sedan",
    "baseManualPrice": 32,
    "autoExtraPrice": 8,
    "engine": "1.2L Turbo",
    "fuel": "Benzin AI-92",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 91,
    "image": "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85",
    "description": "Turbo dvigatel, zamonaviy multimedia, orqa kamera va qulay salon bilan jihozlangan sedan."
  },
  {
    "id": "car-monza",
    "brand": "Chevrolet",
    "model": "Monza RS Turbo",
    "year": 2024,
    "category": "Biznes",
    "bodyStyle": "sedan",
    "baseManualPrice": 38,
    "autoExtraPrice": 7,
    "engine": "1.3L Turbo",
    "fuel": "Benzin AI-95",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 90,
    "image": "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=85",
    "description": "Sport uslubidagi RS eksterieri, qo‘sh ekranli panel va tezkor avtomat uzatma."
  },
  {
    "id": "car-lacetti",
    "brand": "Chevrolet",
    "model": "Lacetti CDX",
    "year": 2019,
    "category": "Ekonom & Komfort",
    "bodyStyle": "sedan",
    "baseManualPrice": 24,
    "autoExtraPrice": 5,
    "engine": "1.6L DOHC",
    "fuel": "Benzin / Metan",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 88,
    "image": "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85",
    "description": "Ishonchli 1.6L dvigatel va yumshoq yurishga ega qulay shahar hamda shahar tashqari sedani."
  },
  {
    "id": "car-malibu2",
    "brand": "Chevrolet",
    "model": "Malibu 2 Premier Turbo",
    "year": 2024,
    "category": "Biznes",
    "bodyStyle": "sedan",
    "baseManualPrice": 55,
    "autoExtraPrice": 10,
    "engine": "2.0L Turbo",
    "fuel": "Benzin AI-95",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 99,
    "image": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
    "description": "Biznes uchrashuvlar va uzoq safarlar uchun 2.0L Turbo quvvatli flagman Chevrolet sedan."
  },
  {
    "id": "car-tracker2",
    "brand": "Chevrolet",
    "model": "Tracker 2 Redline",
    "year": 2024,
    "category": "Yo'ltanlamas / SUV",
    "bodyStyle": "suv",
    "baseManualPrice": 40,
    "autoExtraPrice": 8,
    "engine": "1.2L Turbo",
    "fuel": "Benzin AI-92",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 95,
    "image": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
    "description": "Redline uslubidagi ixcham krossover — yuqori klirens, tejamkorlik va zamonaviy xavfsizlik."
  },
  {
    "id": "car-equinox",
    "brand": "Chevrolet",
    "model": "Equinox RS AWD",
    "year": 2024,
    "category": "Yo'ltanlamas / SUV",
    "bodyStyle": "suv",
    "baseManualPrice": 52,
    "autoExtraPrice": 9,
    "engine": "2.0L Turbo AWD",
    "fuel": "Benzin AI-95",
    "seats": 5,
    "defaultTransmission": "Avtomat",
    "popularScore": 94,
    "image": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85",
    "description": "To‘liq uzatmali (AWD) quvvatli krossover — shahar va safarlarda yuqori dinamika."
  },
  {
    "id": "car-captiva",
    "brand": "Chevrolet",
    "model": "Captiva 5 Premier",
    "year": 2024,
    "category": "Yo'ltanlamas / SUV",
    "bodyStyle": "suv",
    "baseManualPrice": 48,
    "autoExtraPrice": 8,
    "engine": "1.5L Turbo",
    "fuel": "Benzin AI-92",
    "seats": 7,
    "defaultTransmission": "Avtomat",
    "popularScore": 93,
    "image": "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=1200&q=85",
    "description": "7 o‘rinli keng oilaviy SUV — panoramali lyuk, keng salon va oilaviy sayohatlar uchun qulay."
  },
  {
    "id": "car-trailblazer",
    "brand": "Chevrolet",
    "model": "Trailblazer LTZ 4x4",
    "year": 2022,
    "category": "Yo'ltanlamas / SUV",
    "bodyStyle": "suv",
    "baseManualPrice": 68,
    "autoExtraPrice": 12,
    "engine": "3.6L V6",
    "fuel": "Benzin AI-95",
    "seats": 7,
    "defaultTransmission": "Avtomat",
    "popularScore": 91,
    "image": "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85",
    "description": "Kuchli V6 dvigatelli 7 o‘rinli yo‘ltanlamas — tog‘ va murakkab yo‘llar uchun ishonchli."
  },
  {
    "id": "car-traverse",
    "brand": "Chevrolet",
    "model": "Traverse High Country",
    "year": 2024,
    "category": "Yo'ltanlamas / SUV",
    "bodyStyle": "suv",
    "baseManualPrice": 85,
    "autoExtraPrice": 15,
    "engine": "3.6L V6 AWD",
    "fuel": "Benzin AI-95",
    "seats": 7,
    "defaultTransmission": "Avtomat",
    "popularScore": 96,
    "image": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85",
    "description": "High Country darajasidagi keng va hashamatli SUV — katta guruh va VIP safarlar uchun."
  },
  {
    "id": "car-tahoe",
    "brand": "Chevrolet",
    "model": "Tahoe RST Black",
    "year": 2024,
    "category": "Biznes",
    "bodyStyle": "suv",
    "baseManualPrice": 130,
    "autoExtraPrice": 20,
    "engine": "5.3L V8 AWD",
    "fuel": "Benzin AI-95",
    "seats": 7,
    "defaultTransmission": "Avtomat",
    "popularScore": 100,
    "image": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85",
    "description": "5.3L V8 quvvatli flagman Chevrolet yo‘ltanlamasi — maksimal nufuz, kenglik va qulaylik."
  },
  {
    "id": "car-damas",
    "brand": "Chevrolet",
    "model": "Damas D2 Deluxe",
    "year": 2024,
    "category": "Maxsus / Tig'iz",
    "bodyStyle": "van",
    "baseManualPrice": 16,
    "autoExtraPrice": 4,
    "engine": "0.8L",
    "fuel": "Benzin / Metan",
    "seats": 7,
    "defaultTransmission": "Mexanika",
    "popularScore": 89,
    "image": "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=85",
    "description": "Tig‘iz ko‘chalar, yuk tashish va tejamkor kundalik ehtiyojlar uchun ixcham miniven."
  }
];

function getDiscountForDays(days) {
    if (days >= 30)
      return 0.25;
    if (days >= 15)
      return 0.18;
    if (days >= 10)
      return 0.15;
    if (days >= 7)
      return 0.1;
    if (days >= 3)
      return 0.05;
    return 0;
  }

function calcDailyRate(car, transmission, colorName) {
    const autoExtra = transmission === "Avtomat" ? car.autoExtraPrice : 0;
    const colorObj = COLOR_OPTIONS.find((c) => c.name === colorName) || COLOR_OPTIONS[0];
    return car.baseManualPrice + autoExtra + colorObj.extra;
  }

export default function App() {
  const [cars, setCars] = useState(() => {
    try {
      const saved = localStorage.getItem('avtoglass_chevrolet_cars');
      return saved ? JSON.parse(saved) : INITIAL_CARS;
    } catch {
      return INITIAL_CARS;
    }
  });
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('avtoglass_chevrolet_favorites');
      return saved ? JSON.parse(saved) : ['car-cobalt', 'car-malibu2', 'car-tahoe'];
    } catch {
      return ['car-cobalt', 'car-malibu2', 'car-tahoe'];
    }
  });
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('avtoglass_chevrolet_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Hammasi');
  const [sortBy, setSortBy] = useState('popular');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [toast, setToast] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].name);
  const [selectedTransmission, setSelectedTransmission] = useState('Avtomat');
  const [rentalDays, setRentalDays] = useState(1);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminLogin, setAdminLogin] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminTab, setAdminTab] = useState('orders');
  const [adminError, setAdminError] = useState('');
  const [newCar, setNewCar] = useState({
    model: '', year: 2024, category: 'Ekonom & Komfort', bodyStyle: 'sedan',
    baseManualPrice: 28, autoExtraPrice: 7, engine: '1.5L DOHC', fuel: 'Benzin / Metan', seats: 5, image: '',
  });

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2800); };

  useEffect(() => { try { localStorage.setItem('avtoglass_chevrolet_cars', JSON.stringify(cars)); } catch {} }, [cars]);
  useEffect(() => { try { localStorage.setItem('avtoglass_chevrolet_favorites', JSON.stringify(favorites)); } catch {} }, [favorites]);
  useEffect(() => { try { localStorage.setItem('avtoglass_chevrolet_orders', JSON.stringify(orders)); } catch {} }, [orders]);

  const toggleFavorite = (id, e) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const openCarModal = (car) => {
    setSelectedCar(car);
    setSelectedColor(COLOR_OPTIONS[0].name);
    setSelectedTransmission(car.defaultTransmission || 'Avtomat');
    setRentalDays(1);
    setBookingName(currentUser?.name || '');
    setBookingPhone(currentUser?.phone || '');
  };

  const filteredCars = useMemo(() => {
    let list = [...cars];
    if (showFavoritesOnly) list = list.filter((c) => favorites.includes(c.id));
    if (category !== 'Hammasi') list = list.filter((c) => c.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((c) => c.model.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.baseManualPrice - b.baseManualPrice);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.baseManualPrice - a.baseManualPrice);
    else list.sort((a, b) => (b.popularScore || 0) - (a.popularScore || 0));
    return list;
  }, [cars, category, search, sortBy, showFavoritesOnly, favorites]);

  const handleBookCar = (e) => {
    e.preventDefault();
    if (!selectedCar || !bookingName.trim() || !bookingPhone.trim()) return notify('Ism va telefon raqamni kiriting');
    const daily = calcDailyRate(selectedCar, selectedTransmission, selectedColor);
    const total = Math.round(daily * rentalDays * (1 - getDiscountForDays(rentalDays)));
    const ord = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      carName: selectedCar.brand + ' ' + selectedCar.model,
      customerName: bookingName.trim(), phone: bookingPhone.trim(),
      days: rentalDays, transmission: selectedTransmission, color: selectedColor,
      totalPrice: total, status: 'Kutilmoqda', date: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [ord, ...prev]);
    setSelectedCar(null);
    notify('Buyurtma rasmiylashtirildi (' + ord.id + ')');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authPhone.trim() || !authPass.trim()) return notify('Telefon va parolni kiriting');
    setCurrentUser({ name: authMode === 'register' && authName.trim() ? authName.trim() : 'Foydalanuvchi', phone: authPhone.trim() });
    setShowAuthModal(false); setAuthPass('');
    notify('Xush kelibsiz!');
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (adminLogin.trim() === 'asilbek' && adminPass === '12345') {
      setAdminAuthed(true); setAdminError(''); setAdminPass(''); notify('Admin paneliga kirildi');
    } else setAdminError('Login yoki parol noto‘g‘ri.');
  };

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!newCar.model.trim()) return;
    setCars((prev) => [{
      id: 'car-chevrolet-' + Date.now(), brand: 'Chevrolet', model: newCar.model.trim(),
      year: Number(newCar.year) || 2024, category: newCar.category, bodyStyle: newCar.bodyStyle,
      baseManualPrice: Math.max(10, Number(newCar.baseManualPrice) || 25), autoExtraPrice: Math.max(0, Number(newCar.autoExtraPrice) || 6),
      engine: newCar.engine || '1.5L DOHC', fuel: newCar.fuel || 'Benzin', seats: Number(newCar.seats) || 5,
      defaultTransmission: 'Avtomat', popularScore: 92,
      image: newCar.image.trim(), description: 'Admin panel orqali qo‘shilgan Chevrolet avtomobili.',
    }, ...prev]);
    setNewCar({ model: '', year: 2024, category: 'Ekonom & Komfort', bodyStyle: 'sedan', baseManualPrice: 28, autoExtraPrice: 7, engine: '1.5L DOHC', fuel: 'Benzin / Metan', seats: 5, image: '' });
    notify('Yangi Chevrolet avtomobili qo‘shildi');
  };

  const modalDailyRate = selectedCar ? calcDailyRate(selectedCar, selectedTransmission, selectedColor) : 0;
  const modalDiscount = getDiscountForDays(rentalDays);
  const modalTotal = Math.round(modalDailyRate * rentalDays * (1 - modalDiscount));
  const selectedColorHex = COLOR_OPTIONS.find((c) => c.name === selectedColor)?.hex || '#111317';

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 font-sans">
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4">
        <div className="max-w-7xl mx-auto liquid-glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div onClick={() => { setShowFavoritesOnly(false); setCategory('Hammasi'); }} className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-white text-black flex items-center justify-center font-black text-sm">AG</div>
            <div>
              <div className="font-bold text-white leading-none">AVTOGLASS</div>
              <div className="text-[11px] text-zinc-400">Chevrolet Studio Rental</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowFavoritesOnly((v) => !v)} className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-1.5 ${showFavoritesOnly ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30' : 'liquid-pill text-zinc-200'}`}>
              <Icon name={showFavoritesOnly ? 'heart-filled' : 'heart'} className="w-4 h-4 text-rose-400" />
              <span className="hidden sm:inline">Sevimlilar</span>
              <span className="text-[11px] bg-white/10 px-1.5 py-0.5 rounded-md">{favorites.length}</span>
            </button>
            {currentUser ? (
              <button onClick={() => { setCurrentUser(null); notify('Chiqildi'); }} className="px-3 py-2 rounded-xl text-xs sm:text-sm bg-white/10 border border-white/15 flex items-center gap-1.5">
                <Icon name="user" className="w-4 h-4" />
                <span className="hidden md:inline">{currentUser.name}</span>
                <Icon name="logout" className="w-3.5 h-3.5 text-zinc-400" />
              </button>
            ) : (
              <button onClick={() => setShowAuthModal(true)} className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-black flex items-center gap-1.5">
                <Icon name="user" className="w-4 h-4" />
                <span>Kirish</span>
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-20">
        <section className="liquid-glass rounded-3xl p-6 sm:p-10 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white">Qora studiya uslubidagi Chevrolet ijarasi.</h1>
            <p className="text-zinc-400 mt-3 text-sm sm:text-base max-w-xl">Matiz, Cobalt, Gentra, Malibu 2 dan Tahoe RST gacha. Rang va uzatmalar qutisini tanlang — narx bir zumda hisoblanadi.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="liquid-pill rounded-2xl px-4 py-3"><div className="text-xl font-bold text-white">{cars.length}</div><div className="text-[11px] text-zinc-400">Chevrolet</div></div>
            <div className="liquid-pill rounded-2xl px-4 py-3"><div className="text-xl font-bold text-emerald-400">-25%</div><div className="text-[11px] text-zinc-400">1 oy ijara</div></div>
            <div className="liquid-pill rounded-2xl px-4 py-3"><div className="text-xl font-bold text-white">24/7</div><div className="text-[11px] text-zinc-400">Xizmat</div></div>
          </div>
        </section>
        <section className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Icon name="search" className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Model qidiring (Cobalt, Gentra, Malibu, Tahoe)..." className="w-full liquid-pill rounded-xl pl-10 pr-4 py-2.5 text-sm text-white outline-none" />
          </div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="liquid-pill rounded-xl px-4 py-2.5 text-sm text-zinc-200 bg-[#12141a] outline-none">
            <option value="popular">Saralash: Mashhur</option>
            <option value="price-asc">Arzondan qimmatga</option>
            <option value="price-desc">Qimmatdan arzonga</option>
          </select>
        </section>
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap ${category === cat ? 'bg-white text-black' : 'liquid-pill text-zinc-300'}`}>{cat}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredCars.map((car) => (
            <div key={car.id} onClick={() => openCarModal(car)} className="group liquid-card rounded-3xl overflow-hidden cursor-pointer flex flex-col hover:border-white/25 transition">
              <div className="relative">
                <StudioCarImage src={car.image} alt={car.model} bodyStyle={car.bodyStyle} className="h-48 w-full" />
                <span className="absolute top-3 left-3 z-20 text-[10px] px-2.5 py-1 rounded-full bg-black/60 border border-white/15">{car.category}</span>
                <button onClick={(e) => toggleFavorite(car.id, e)} className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 border border-white/15 flex items-center justify-center">
                  <Icon name={favorites.includes(car.id) ? 'heart-filled' : 'heart'} className={`w-4 h-4 ${favorites.includes(car.id) ? 'text-rose-400' : 'text-zinc-200'}`} />
                </button>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex justify-between text-[11px] text-zinc-400"><span>{car.brand}</span><span>{car.year}</span></div>
                  <h3 className="font-semibold text-white mt-1">{car.model}</h3>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div><span className="text-lg font-bold text-white">${car.baseManualPrice}</span><span className="text-xs text-zinc-400"> / kun</span></div>
                  <span className="text-xs px-3 py-1.5 rounded-xl bg-white/10 group-hover:bg-white group-hover:text-black transition">Tanlash</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      {selectedCar && (
        <div onClick={() => setSelectedCar(null)} className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div onClick={(e) => e.stopPropagation()} className="liquid-glass w-full max-w-4xl rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <StudioCarImage src={selectedCar.image} alt={selectedCar.model} bodyStyle={selectedCar.bodyStyle} tintHex={selectedColorHex} className="h-64 md:h-full min-h-[260px]" />
            <form onSubmit={handleBookCar} className="p-6 space-y-4 max-h-[85vh] overflow-y-auto">
              <div className="flex justify-between items-start">
                <div><div className="text-xs text-zinc-400">{selectedCar.brand} • {selectedCar.year}</div><h2 className="text-2xl font-bold text-white">{selectedCar.model}</h2></div>
                <button type="button" onClick={() => setSelectedCar(null)} className="w-8 h-8 rounded-full liquid-pill flex items-center justify-center"><Icon name="x" className="w-4 h-4" /></button>
              </div>
              <p className="text-xs text-zinc-400">{selectedCar.description}</p>
              <div className="flex flex-wrap gap-2">
                {COLOR_OPTIONS.map((c) => (
                  <button type="button" key={c.name} onClick={() => setSelectedColor(c.name)} className={`px-2.5 py-1.5 rounded-xl text-[11px] flex items-center gap-1.5 border ${selectedColor === c.name ? 'border-white bg-white/15' : 'border-white/10'}`}>
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.hex }} />{c.name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['Avtomat', 'Mexanika'].map((tr) => (
                  <button type="button" key={tr} onClick={() => setSelectedTransmission(tr)} className={`py-2 rounded-xl text-xs font-medium border ${selectedTransmission === tr ? 'bg-white text-black border-white' : 'liquid-pill text-zinc-300'}`}>{tr}</button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {RENTAL_PRESETS.map((p) => (
                  <button type="button" key={p.days} onClick={() => setRentalDays(p.days)} className={`py-1.5 rounded-xl text-[11px] border ${rentalDays === p.days ? 'bg-white text-black border-white' : 'liquid-pill text-zinc-300'}`}>{p.label}</button>
                ))}
              </div>
              <input type="number" min="1" max="90" value={rentalDays} onChange={(e) => setRentalDays(Math.max(1, Math.min(90, Number(e.target.value) || 1)))} className="w-28 liquid-pill rounded-xl px-3 py-1.5 text-xs text-white outline-none" />
              <div className="grid grid-cols-2 gap-2">
                <input type="text" placeholder="Ismingiz" value={bookingName} onChange={(e) => setBookingName(e.target.value)} className="liquid-pill rounded-xl px-3 py-2 text-xs text-white outline-none" />
                <input type="tel" placeholder="+998 90..." value={bookingPhone} onChange={(e) => setBookingPhone(e.target.value)} className="liquid-pill rounded-xl px-3 py-2 text-xs text-white outline-none" />
              </div>
              <div className="liquid-pill rounded-2xl p-3.5 flex items-center justify-between">
                <div><div className="text-[11px] text-zinc-400">${modalDailyRate}/kun × {rentalDays} kun</div><div className="text-2xl font-bold text-white">${modalTotal}</div></div>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-white text-black text-sm font-semibold">Bron qilish</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showAuthModal && (
        <div onClick={() => setShowAuthModal(false)} className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="liquid-glass w-full max-w-md rounded-3xl p-6">
            <div className="flex justify-between mb-4"><h2 className="text-xl font-bold">{authMode === 'login' ? 'Kirish' : 'Ro‘yxatdan o‘tish'}</h2><button onClick={() => setShowAuthModal(false)} className="w-8 h-8 rounded-full liquid-pill flex items-center justify-center"><Icon name="x" className="w-4 h-4" /></button></div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button onClick={() => setAuthMode('login')} className={`py-2 rounded-xl text-xs font-semibold ${authMode === 'login' ? 'bg-white text-black' : 'liquid-pill'}`}>Kirish</button>
              <button onClick={() => setAuthMode('register')} className={`py-2 rounded-xl text-xs font-semibold ${authMode === 'register' ? 'bg-white text-black' : 'liquid-pill'}`}>Ro‘yxatdan o‘tish</button>
            </div>
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'register' && <input type="text" placeholder="Ismingiz" value={authName} onChange={(e) => setAuthName(e.target.value)} className="w-full liquid-pill rounded-xl px-4 py-2.5 text-sm text-white outline-none" />}
              <input type="tel" placeholder="Telefon" value={authPhone} onChange={(e) => setAuthPhone(e.target.value)} className="w-full liquid-pill rounded-xl px-4 py-2.5 text-sm text-white outline-none" />
              <input type="password" placeholder="Parol" value={authPass} onChange={(e) => setAuthPass(e.target.value)} className="w-full liquid-pill rounded-xl px-4 py-2.5 text-sm text-white outline-none" />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-white text-black font-semibold text-sm">{authMode === 'login' ? 'Kirish' : 'Hisob yaratish'}</button>
            </form>
            <div className="mt-4 pt-3 border-t border-white/10 text-center">
              <button type="button" onClick={() => { setShowAuthModal(false); setShowAdminModal(true); }} className="text-[11px] text-zinc-500 hover:text-zinc-300">Admin kirish</button>
            </div>
          </div>
        </div>
      )}
      {showAdminModal && (
        <div onClick={() => setShowAdminModal(false)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div onClick={(e) => e.stopPropagation()} className="liquid-glass w-full max-w-4xl rounded-3xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between mb-5"><h2 className="text-xl font-bold">Admin Panel</h2><button onClick={() => setShowAdminModal(false)} className="w-8 h-8 rounded-full liquid-pill flex items-center justify-center"><Icon name="x" className="w-4 h-4" /></button></div>
            {!adminAuthed ? (
              <form onSubmit={handleAdminSubmit} className="max-w-sm mx-auto space-y-3 py-6">
                <input type="text" placeholder="Login" value={adminLogin} onChange={(e) => setAdminLogin(e.target.value)} className="w-full liquid-pill rounded-xl px-4 py-2.5 text-sm text-white outline-none" />
                <input type="password" placeholder="Parol" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} className="w-full liquid-pill rounded-xl px-4 py-2.5 text-sm text-white outline-none" />
                {adminError && <div className="text-xs text-rose-400 text-center">{adminError}</div>}
                <button type="submit" className="w-full py-2.5 rounded-xl bg-white text-black font-semibold text-sm">Panelga kirish</button>
              </form>
            ) : (
              <div>
                <div className="flex gap-2 mb-5">
                  <button onClick={() => setAdminTab('orders')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${adminTab === 'orders' ? 'bg-white text-black' : 'liquid-pill'}`}>Buyurtmalar ({orders.length})</button>
                  <button onClick={() => setAdminTab('cars')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${adminTab === 'cars' ? 'bg-white text-black' : 'liquid-pill'}`}>Avtomobillar ({cars.length})</button>
                  <button onClick={() => setAdminTab('add')} className={`px-4 py-2 rounded-xl text-xs font-semibold ${adminTab === 'add' ? 'bg-white text-black' : 'liquid-pill'}`}>+ Yangi mashina</button>
                </div>
                {adminTab === 'orders' && <div className="space-y-2">{orders.map((o) => <div key={o.id} className="liquid-pill rounded-2xl p-4 flex justify-between items-center"><div><div className="font-semibold text-sm">{o.carName}</div><div className="text-xs text-zinc-400">{o.customerName} • {o.phone} • {o.days} kun</div></div><div className="flex items-center gap-2"><b>${o.totalPrice}</b><select value={o.status} onChange={(e) => setOrders((p) => p.map((x) => x.id === o.id ? { ...x, status: e.target.value } : x))} className="bg-[#12141a] border border-white/15 rounded-xl px-2 py-1 text-xs"><option>Kutilmoqda</option><option>Tasdiqlangan</option><option>Yakunlangan</option></select></div></div>)}</div>}
                {adminTab === 'cars' && <div className="space-y-2">{cars.map((c) => <div key={c.id} className="liquid-pill rounded-2xl px-4 py-3 flex justify-between items-center"><div><div className="font-semibold text-sm">{c.brand} {c.model}</div><div className="text-xs text-zinc-400">{c.category}</div></div><div className="flex items-center gap-2"><button onClick={() => setCars((p) => p.map((x) => x.id === c.id ? { ...x, baseManualPrice: Math.max(10, x.baseManualPrice - 5) } : x))} className="w-7 h-7 rounded bg-white/10">-5</button><span className="w-14 text-center font-bold">${c.baseManualPrice}</span><button onClick={() => setCars((p) => p.map((x) => x.id === c.id ? { ...x, baseManualPrice: x.baseManualPrice + 5 } : x))} className="w-7 h-7 rounded bg-white/10">+5</button><button onClick={() => setCars((p) => p.filter((x) => x.id !== c.id))} className="p-2 rounded bg-rose-500/20 text-rose-400"><Icon name="trash" className="w-4 h-4" /></button></div></div>)}</div>}
                {adminTab === 'add' && <form onSubmit={handleAddCar} className="grid grid-cols-1 sm:grid-cols-2 gap-3"><input type="text" required placeholder="Model nomi" value={newCar.model} onChange={(e) => setNewCar({ ...newCar, model: e.target.value })} className="liquid-pill rounded-xl px-3.5 py-2.5 text-sm outline-none" /><input type="number" placeholder="Kunlik narx ($)" value={newCar.baseManualPrice} onChange={(e) => setNewCar({ ...newCar, baseManualPrice: e.target.value })} className="liquid-pill rounded-xl px-3.5 py-2.5 text-sm outline-none" /><input type="text" placeholder="Rasm URL" value={newCar.image} onChange={(e) => setNewCar({ ...newCar, image: e.target.value })} className="liquid-pill rounded-xl px-3.5 py-2.5 text-sm outline-none sm:col-span-2" /><button type="submit" className="sm:col-span-2 py-2.5 rounded-xl bg-white text-black font-semibold text-sm">Qo‘shish</button></form>}
              </div>
            )}
          </div>
        </div>
      )}
      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] liquid-glass px-4 py-2.5 rounded-full text-xs flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
