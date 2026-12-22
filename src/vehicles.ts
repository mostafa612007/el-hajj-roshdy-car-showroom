export type Vehicle = {
  id: string;
  brand: string;
  name: string;
  model: string;
  year: number;
  price: number;
  condition: "new" | "used";
  mileage: number;
  engine: number;
  image: string;
  position?: string;
  description: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "mercedes-c180",
    brand: "mercedes",
    name: "مرسيدس C180 AMG",
    model: "Mercedes-Benz C180 AMG",
    year: 2024,
    price: 2450000,
    condition: "new",
    mileage: 0,
    engine: 1500,
    image: "/images/cars/mercedes.webp",
    description:
      "أناقة مرسيدس في كل تفصيلة. تصميم رياضي مميز، مقصورة مريحة وتجهيزات متكاملة تمنحك تجربة قيادة مختلفة.",
  },
  {
    id: "hyundai-tucson",
    brand: "hyundai",
    name: "هيونداي توسان بريميوم",
    model: "Hyundai Tucson Premium",
    year: 2023,
    price: 1850000,
    condition: "used",
    mileage: 28000,
    engine: 1600,
    image: "/images/cars/tucson.webp",
    description:
      "سيارة عائلية بمساحة رحبة وتصميم جريء. تجمع بين راحة الرحلات الطويلة وسهولة القيادة في المدينة.",
  },
  {
    id: "bmw-320i",
    brand: "bmw",
    name: "بي إم دبليو 320i M Sport",
    model: "BMW 320i M Sport",
    year: 2024,
    price: 2850000,
    condition: "new",
    mileage: 0,
    engine: 2000,
    image: "/images/cars/bmw.webp",
    description:
      "أداء رياضي وشخصية لا تخطئها العين. سيدان فاخرة بتجهيزات M Sport ولمسات داخلية تعزز متعة كل رحلة.",
  },
  {
    id: "toyota-corolla",
    brand: "toyota",
    name: "تويوتا كورولا الفئة الثانية",
    model: "Toyota Corolla Comfort",
    year: 2022,
    price: 1250000,
    condition: "used",
    mileage: 45000,
    engine: 1600,
    image: "/images/cars/toyota.webp",
    description:
      "الاختيار العملي لكل يوم. راحة واعتمادية ومساحة مناسبة للعائلة، مع تجهيزات تساعدك على الاستمتاع بالطريق.",
  },
  {
    id: "kia-sportage",
    brand: "kia",
    name: "كيا سبورتاج GT Line",
    model: "Kia Sportage GT Line",
    year: 2025,
    price: 2150000,
    condition: "new",
    mileage: 0,
    engine: 1600,
    image: "/images/cars/sportage.webp",
    description:
      "تصميم عصري يجمع بين القوة والراحة. مقصورة واسعة وتجهيزات عملية تناسب مغامراتك اليومية ورحلات العائلة.",
  },
  {
    id: "mg-rx5",
    brand: "mg",
    name: "إم جي RX5 لاكشري",
    model: "MG RX5 Luxury",
    year: 2024,
    price: 950000,
    condition: "new",
    mileage: 0,
    engine: 1500,
    image: "/images/cars/mg.webp",
    description:
      "كروس أوفر بتصميم أنيق وقيمة مميزة. مساحة داخلية مريحة وتجهيزات متكاملة لكل أفراد العائلة.",
  },
];

export const brands = [
  { value: "mercedes", label: "مرسيدس بنز" },
  { value: "hyundai", label: "هيونداي" },
  { value: "bmw", label: "بي إم دبليو" },
  { value: "toyota", label: "تويوتا" },
  { value: "kia", label: "كيا" },
  { value: "mg", label: "إم جي" },
];

export const formatNumber = new Intl.NumberFormat("en-EG", {
  maximumFractionDigits: 0,
}).format;

export type Filters = {
  brand: string;
  year: string;
  budget: string;
  condition: string;
  transmission: string;
};
export const emptyFilters: Filters = {
  brand: "all",
  year: "all",
  budget: "all",
  condition: "all",
  transmission: "all",
};

export function filterVehicles(filters: Filters) {
  return vehicles.filter((car) => {
    if (filters.brand !== "all" && filters.brand !== car.brand) return false;
    if (filters.year !== "all" && Number(filters.year) !== car.year)
      return false;
    if (filters.condition !== "all" && filters.condition !== car.condition)
      return false;
    if (filters.transmission === "manual") return false;
    if (filters.budget === "under-1500" && car.price >= 1500000) return false;
    if (
      filters.budget === "1500-2000" &&
      (car.price < 1500000 || car.price > 2000000)
    )
      return false;
    if (filters.budget === "over-2000" && car.price <= 2000000) return false;
    return true;
  });
}
