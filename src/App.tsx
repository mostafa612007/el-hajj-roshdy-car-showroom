import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  Banknote,
  CalendarDays,
  CarFront,
  Check,
  CheckCheck,
  Clock3,
  Copy,
  Fuel,
  Gauge,
  Handshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Settings2,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import FinanceCalculator from "./FinanceCalculator";
import BookingForm from "./BookingForm";
import { Brand, Modal, SelectField, WhatsAppIcon } from "./ui";
import { brands, emptyFilters, filterVehicles, formatNumber } from "./vehicles";
import type { Filters, Vehicle } from "./vehicles";
import { showroom, whatsappLink } from "./config";

const navigation = [
  { id: "home", name: "الرئيسية" },
  { id: "inventory", name: "السيارات" },
  { id: "services", name: "ليه تختارنا" },
  { id: "finance", name: "التقسيط" },
  { id: "testimonials", name: "آراء العملاء" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="page-shell header-inner">
        <Brand onClick={closeMenu} />
        <nav className="desktop-nav" aria-label="القائمة الرئيسية">
          {navigation.map(({ id, name }) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setActive(id)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a href="#booking" className="button button-red header-booking">
          احجز موعدك
        </a>
        <button
          ref={menuRef}
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <X size={23} aria-hidden="true" />
          ) : (
            <Menu size={23} aria-hidden="true" />
          )}
        </button>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="قائمة الهاتف"
        hidden={!menuOpen}
      >
        <div className="page-shell">
          {navigation.map(({ id, name }) => (
            <a
              href={`#${id}`}
              key={id}
              onClick={closeMenu}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
          <a href="#booking" onClick={closeMenu}>
            احجز موعدك
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero({ onContact }: { onContact: () => void }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src="/images/showroom-hero.webp"
        width="2400"
        height="1600"
        alt="سيارة مرسيدس سوداء داخل صالة عرض السيارات"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="page-shell hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span />
            معرض الحج رشدي.. خبرة وثقة في عالم السيارات
          </p>
          <h1 id="hero-title">عربيتك الجاية مستنياك</h1>
          <p className="hero-description">
            سيارات جديدة ومستعملة بأفضل الأسعار. مع معرض الحج رشدي، اختار عربيتك
            براحة بال وخلي الباقي علينا.
          </p>
          <div className="hero-actions">
            <a href="#inventory" className="button button-red">
              <CarFront size={19} aria-hidden="true" />
              تصفح السيارات
            </a>
            <button
              type="button"
              className="button button-green"
              onClick={onContact}
            >
              <WhatsAppIcon />
              تواصل واتساب
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function VehicleSearch({
  onSearch,
  appliedFilters,
}: {
  onSearch: (filters: Filters) => void;
  appliedFilters: Filters;
}) {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  useEffect(() => {
    setFilters(appliedFilters);
  }, [appliedFilters]);
  function update(key: keyof Filters, value: string) {
    setFilters((previous) => ({ ...previous, [key]: value }));
  }
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(filters);
  }

  return (
    <div className="page-shell search-shell">
      <form
        className="vehicle-search"
        onSubmit={search}
        aria-label="ابحث عن سيارتك"
      >
        <SelectField
          label="الماركة"
          id="search-brand"
          value={filters.brand}
          onChange={(value) => update("brand", value)}
        >
          <option value="all">كل الماركات</option>
          {brands.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="السعر"
          id="search-budget"
          value={filters.budget}
          onChange={(value) => update("budget", value)}
        >
          <option value="all">كل الأسعار</option>
          <option value="under-1500">أقل من 1.5 مليون</option>
          <option value="1500-2000">1.5 إلى 2 مليون</option>
          <option value="over-2000">أكثر من 2 مليون</option>
        </SelectField>
        <SelectField
          label="سنة الموديل"
          id="search-year"
          value={filters.year}
          onChange={(value) => update("year", value)}
        >
          <option value="all">كل السنوات</option>
          {[2025, 2024, 2023, 2022].map((year) => (
            <option value={year} key={year}>
              {year}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="ناقل الحركة"
          id="search-transmission"
          value={filters.transmission}
          onChange={(value) => update("transmission", value)}
        >
          <option value="all">كل الأنواع</option>
          <option value="automatic">أوتوماتيك</option>
          <option value="manual">مانيوال</option>
        </SelectField>
        <SelectField
          label="حالة السيارة"
          id="search-condition"
          value={filters.condition}
          onChange={(value) => update("condition", value)}
        >
          <option value="all">جديدة ومستعملة</option>
          <option value="new">جديدة</option>
          <option value="used">مستعملة</option>
        </SelectField>
        <button className="button button-red search-button" type="submit">
          <Search size={18} aria-hidden="true" />
          ابحث الآن
        </button>
      </form>
    </div>
  );
}

function Price({ value }: { value: number }) {
  return (
    <span className="price">
      <bdi>{formatNumber(value)}</bdi>
      <small>ج.م</small>
    </span>
  );
}

function VehicleCard({
  vehicle,
  onOpen,
}: {
  vehicle: Vehicle;
  onOpen: () => void;
}) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-photo">
        <img
          src={vehicle.image}
          alt=""
          width="700"
          height="450"
          style={{ objectPosition: vehicle.position }}
          decoding="async"
        />
        <span className={`condition condition-${vehicle.condition}`}>
          {vehicle.condition === "new" ? "جديدة" : "مستعملة"}
        </span>
      </div>
      <div className="vehicle-info">
        <h3>{vehicle.name}</h3>
        <div className="vehicle-specs">
          <span>
            <CalendarDays size={14} aria-hidden="true" />
            <bdi>{vehicle.year}</bdi>
          </span>
          <span>
            <Settings2 size={14} aria-hidden="true" />
            أوتوماتيك
          </span>
          <span>
            <Gauge size={14} aria-hidden="true" />
            <bdi>{formatNumber(vehicle.mileage)}</bdi> كم
          </span>
        </div>
        <div className="vehicle-bottom">
          <Price value={vehicle.price} />
          <button
            className="vehicle-details"
            onClick={onOpen}
            type="button"
            aria-label={`تفاصيل ${vehicle.name}`}
          >
            التفاصيل <ArrowLeft size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function Inventory({
  filters,
  onChange,
  onOpen,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onOpen: (vehicle: Vehicle) => void;
}) {
  const matching = filterVehicles(filters);
  const hasFilters = Object.entries(filters).some(
    ([key, value]) => key !== "condition" && value !== "all",
  );

  return (
    <section
      className="inventory-section"
      id="inventory"
      aria-labelledby="inventory-title"
    >
      <div className="page-shell">
        <div className="section-heading inventory-heading">
          <div>
            <h2 className="section-title" id="inventory-title">
              السيارات المتاحة الآن
            </h2>
            <p className="section-description">
              تشكيلة متنوعة من السيارات الجديدة والمستعملة، اختار اللي يناسبك.
            </p>
          </div>
          <div
            className="inventory-tabs"
            role="group"
            aria-label="حالة السيارات المعروضة"
          >
            {[
              { id: "all", name: "الكل" },
              { id: "new", name: "جديدة" },
              { id: "used", name: "مستعملة" },
            ].map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filters.condition === id}
                onClick={() => onChange({ ...filters, condition: id })}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">
          عدد السيارات المطابقة: {matching.length}
        </p>
        {hasFilters && (
          <div className="filter-feedback">
            <span>{matching.length} سيارات مطابقة لبحثك</span>
            <button
              type="button"
              className="text-button"
              onClick={() => onChange(emptyFilters)}
            >
              مسح الفلاتر <X size={14} aria-hidden="true" />
            </button>
          </div>
        )}
        {matching.length ? (
          <div className="vehicle-grid" key={JSON.stringify(filters)}>
            {matching.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onOpen={() => onOpen(vehicle)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-inventory">
            <Search size={32} aria-hidden="true" />
            <h3>لسه بندوّر على الاختيار المناسب ليك</h3>
            <p>لا توجد سيارات مطابقة حالياً. جرّب تغيير خيارات البحث.</p>
            <button
              className="button button-red"
              type="button"
              onClick={() => onChange(emptyFilters)}
            >
              عرض كل السيارات
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

const services = [
  {
    icon: ShieldCheck,
    title: "فحص شامل",
    text: "كل سيارة بتعدي على فحص فني دقيق، عشان تطمّن على كل تفصيلة قبل ما تختار.",
  },
  {
    icon: BadgeCheck,
    title: "ضمان",
    text: "اختيارات موثوقة وبيانات واضحة، مع مراجعة شروط الضمان الخاصة بكل سيارة.",
  },
  {
    icon: Banknote,
    title: "أنظمة تقسيط",
    text: "حلول تمويل مرنة تناسب ميزانيتك، بمقدم ومدة سداد على قد احتياجاتك.",
  },
  {
    icon: Handshake,
    title: "استبدال سيارتك",
    text: "بدّل عربيتك القديمة بالجديدة اللي بتحلم بيها، بخطوات بسيطة وتقييم عادل.",
  },
];

function WhyRoshdy() {
  return (
    <section
      id="services"
      className="services-section"
      aria-labelledby="services-title"
    >
      <div className="page-shell">
        <div className="section-heading reveal">
          <div>
            <h2 id="services-title" className="section-title">
              ليه تختار معرض الحج رشدي؟
            </h2>
            <p className="section-description">
              مش بس بنبيع عربيات، إحنا بنبني ثقة تدوم معاك.
            </p>
          </div>
        </div>
        <div className="services-grid reveal">
          {services.map(({ icon: Icon, title, text }) => (
            <article className="service" key={title}>
              <span className="service-icon">
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "محمد عبد الرحمن",
    car: "مرسيدس C180",
    text: "تجربة محترمة من أول مكالمة لحد ما استلمت العربية. كل التفاصيل كانت واضحة، والعربية زي ما اتوصفت بالظبط. أنصح أي حد يدور على راحة باله.",
  },
  {
    name: "أحمد سعيد",
    car: "هيونداي توسان",
    text: "كنت محتار في نظام التقسيط، والفريق شرح لي كل الاختيارات بهدوء لحد ما لقيت اللي يناسبني. تعامل راقي واهتمام حقيقي بالعميل.",
  },
  {
    name: "محمود علي",
    car: "بي إم دبليو 320i",
    text: "بدلت عربيتي القديمة عندهم والتقييم كان عادل جداً. خلصت الإجراءات بسهولة واستلمت عربيتي الجديدة. ناس محترمة وتستاهل الثقة.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="testimonials-section"
      aria-labelledby="testimonials-title"
    >
      <div className="page-shell">
        <div className="section-heading reveal">
          <div>
            <h2 id="testimonials-title" className="section-title">
              آراء عملائنا
            </h2>
            <p className="section-description">
              نماذج توضيحية لتجربة الشراء وراحة البال معانا.
            </p>
          </div>
        </div>
        <div className="testimonials-grid reveal">
          {testimonials.map((review) => (
            <figure className="testimonial" key={review.name}>
              <div className="stars" role="img" aria-label="تقييم 5 من 5 نجوم">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="currentColor"
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote>{review.text}</blockquote>
              <figcaption>
                <div>
                  <strong>{review.name}</strong>
                  <span>اختار {review.car}</span>
                </div>
                <span className="review-mark">
                  <CheckCheck size={14} aria-hidden="true" />
                  نموذج رأي
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onContact }: { onContact: () => void }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-about">
            <Brand />
            <p>
              وجهتك الموثوقة لشراء وبيع واستبدال السيارات. بنساعدك تلاقي العربية
              المناسبة ليك ولعيلتك بكل ثقة وراحة بال.
            </p>
            <h3>مواعيد الزيارة</h3>
            <p>
              اختار موعدك من نموذج المعاينة، وتواصل مع فريقنا لتأكيده قبل
              الزيارة.
            </p>
          </div>
          <div className="footer-contact">
            <h3>تواصل معنا</h3>
            <ul>
              <li>
                <Phone size={17} aria-hidden="true" />
                {showroom.phone ? (
                  <a href={`tel:${showroom.phone}`}>
                    <bdi>{showroom.phone}</bdi>
                  </a>
                ) : (
                  <button type="button" onClick={onContact}>
                    تواصل مع فريق المبيعات
                  </button>
                )}
              </li>
              <li>
                <WhatsAppIcon width={17} height={17} />
                <button type="button" onClick={onContact}>
                  راسلنا على واتساب
                </button>
              </li>
              <li>
                <MapPin size={17} aria-hidden="true" />
                <span>{showroom.address}</span>
              </li>
              <li>
                <Clock3 size={17} aria-hidden="true" />
                <a href="#booking">الزيارات بموعد مسبق</a>
              </li>
            </ul>
            <div className="footer-contact-actions">
              <button
                type="button"
                onClick={onContact}
                aria-label="التواصل عبر واتساب"
              >
                <WhatsAppIcon width={18} height={18} />
              </button>
              <a href="#booking" aria-label="حجز موعد">
                <CalendarDays size={18} aria-hidden="true" />
              </a>
              <a
                href={showroom.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="البحث عن المعرض على الخريطة"
              >
                <MapPin size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="footer-location">
            <h3>موقع المعرض على الخريطة</h3>
            <a
              className="map-preview"
              href={showroom.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="البحث عن معرض الحج رشدي على خرائط جوجل"
            >
              <svg
                viewBox="0 0 380 190"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect width="380" height="190" fill="#23272c" />
                <g stroke="#333940" strokeWidth="13" fill="none">
                  <path d="m-20 80 420 15M50-20l65 230M230-20l-10 230M330-20l-22 230M-20 153l420-40M-20 24l420 20" />
                </g>
                <g stroke="#444a52" strokeWidth="2" fill="none">
                  <path d="m-20 80 420 15M50-20l65 230M230-20l-10 230M330-20l-22 230M-20 153l420-40M-20 24l420 20" />
                </g>
              </svg>
              <span className="map-location-label">
                <MapPin size={18} fill="var(--red)" />
                معرض الحج رشدي
              </span>
              <span className="map-link">
                افتح في خرائط جوجل <ArrowUpLeft size={13} />
              </span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} معرض الحج رشدي. جميع الحقوق محفوظة.
          </span>
          <span>الصور والسيارات والأسعار المعروضة للتوضيح.</span>
        </div>
      </div>
    </footer>
  );
}

function VehicleDetails({
  vehicle,
  onBook,
  onEnquire,
}: {
  vehicle: Vehicle;
  onBook: () => void;
  onEnquire: () => void;
}) {
  return (
    <>
      <img
        src={vehicle.image}
        alt={vehicle.name}
        className="detail-photo"
        width="700"
        height="450"
      />
      <div className="detail-body">
        <span className={`detail-condition ${vehicle.condition}`}>
          {vehicle.condition === "new" ? "سيارة جديدة" : "سيارة مستعملة"}
        </span>
        <h2 id="modal-title">{vehicle.name}</h2>
        <p className="detail-model" dir="ltr">
          {vehicle.model}
        </p>
        <p className="detail-description">{vehicle.description}</p>
        <dl className="detail-specs">
          <div>
            <CalendarDays size={19} />
            <dt>سنة الموديل</dt>
            <dd>{vehicle.year}</dd>
          </div>
          <div>
            <Gauge size={19} />
            <dt>المسافة</dt>
            <dd>
              <bdi>{formatNumber(vehicle.mileage)}</bdi> كم
            </dd>
          </div>
          <div>
            <Settings2 size={19} />
            <dt>ناقل الحركة</dt>
            <dd>أوتوماتيك</dd>
          </div>
          <div>
            <Fuel size={19} />
            <dt>المحرك</dt>
            <dd>
              <bdi>{vehicle.engine}</bdi> سي سي
            </dd>
          </div>
        </dl>
        <div className="detail-price">
          <span>السعر المعروض</span>
          <Price value={vehicle.price} />
        </div>
        <div className="detail-actions">
          <button className="button button-red" type="button" onClick={onBook}>
            <CalendarDays size={18} />
            احجز معاينة
          </button>
          <button
            className="button button-green"
            type="button"
            onClick={onEnquire}
          >
            <WhatsAppIcon />
            استفسر عن السيارة
          </button>
        </div>
        <p className="detail-note">
          الصورة والمواصفات للتوضيح. تواصل معنا لتأكيد السعر والتوافر والتجهيزات
          الفعلية.
        </p>
      </div>
    </>
  );
}

function ContactMessage({ initialMessage }: { initialMessage: string }) {
  const [message, setMessage] = useState(initialMessage);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <div className="contact-message">
      <span className="contact-message-icon">
        <WhatsAppIcon width={30} height={30} />
      </span>
      <h2 id="modal-title">خلّينا نساعدك تختار عربيتك</h2>
      <p>
        {showroom.whatsapp
          ? "جهّز استفسارك وافتح واتساب للتواصل مع فريق المعرض."
          : "جهّز استفسارك وشاركه مع جهة اتصال المعرض على واتساب. رقم المعرض المباشر غير مضاف بعد."}
      </p>
      <label className="field">
        <span>رسالتك للمعرض</span>
        <textarea
          rows={6}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setCopied(false);
          }}
        />
      </label>
      <div className="contact-message-actions">
        <a
          className="button button-green"
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          فتح واتساب
        </a>
        <button className="button button-outline" type="button" onClick={copy}>
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied ? "تم نسخ الرسالة" : "نسخ الرسالة"}
        </button>
      </div>
      {copyError && (
        <p className="form-error" role="alert">
          تعذر النسخ التلقائي. يمكنك تحديد الرسالة ونسخها يدوياً.
        </p>
      )}
      <p className="contact-privacy">
        <Mail size={14} aria-hidden="true" />
        لن تُرسل أي بيانات قبل اختيارك إرسال الرسالة.
      </p>
    </div>
  );
}

export default function App() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [bookingSelection, setBookingSelection] = useState({
    vehicleId: "",
    version: 0,
  });
  const [detail, setDetail] = useState<Vehicle | null>(null);
  const [contactMessage, setContactMessage] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07 },
    );
    document.querySelectorAll(".reveal").forEach((element) => {
      element.classList.add("will-reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  function contact(
    message = "مرحباً معرض الحج رشدي، أريد الاستفسار عن السيارات المتاحة وأنظمة التقسيط.",
  ) {
    setContactMessage(message);
  }

  function search(next: Filters) {
    setFilters(next);
    document
      .getElementById("inventory")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function book(vehicle: Vehicle) {
    setBookingSelection((previous) => ({
      vehicleId: vehicle.id,
      version: previous.version + 1,
    }));
    setDetail(null);
    requestAnimationFrame(() => {
      document
        .getElementById("booking")
        ?.scrollIntoView({ behavior: "smooth" });
      document
        .querySelector<HTMLInputElement>('input[name="name"]')
        ?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <a className="skip-link" href="#main">
        انتقل إلى المحتوى
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero onContact={() => contact()} />
        <VehicleSearch onSearch={search} appliedFilters={filters} />
        <Inventory filters={filters} onChange={setFilters} onOpen={setDetail} />
        <WhyRoshdy />
        <FinanceCalculator onEnquire={contact} />
        <Testimonials />
        <BookingForm
          selectedVehicle={bookingSelection.vehicleId}
          selectionVersion={bookingSelection.version}
        />
      </main>
      <Footer onContact={() => contact()} />
      <button
        className="floating-whatsapp"
        type="button"
        onClick={() => contact()}
      >
        <WhatsAppIcon width={21} height={21} />
        تواصل واتساب
      </button>
      {detail && (
        <Modal onClose={() => setDetail(null)} wide>
          <VehicleDetails
            vehicle={detail}
            onBook={() => book(detail)}
            onEnquire={() => {
              const name = detail.name;
              setDetail(null);
              contact(
                `مرحباً معرض الحج رشدي، أريد الاستفسار عن ${name} وسعرها الحالي وإمكانية حجز معاينة.`,
              );
            }}
          />
        </Modal>
      )}
      {contactMessage !== null && (
        <Modal onClose={() => setContactMessage(null)}>
          <ContactMessage initialMessage={contactMessage} />
        </Modal>
      )}
    </>
  );
}
