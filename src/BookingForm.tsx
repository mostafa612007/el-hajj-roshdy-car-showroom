import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  CalendarCheck,
  CalendarDays,
  Check,
  Download,
  Pencil,
  Phone,
  UserRound,
} from "lucide-react";
import { showroom, whatsappLink } from "./config";
import { vehicles } from "./vehicles";
import { SelectField, WhatsAppIcon } from "./ui";

type Booking = {
  name: string;
  phone: string;
  vehicleId: string;
  date: string;
  time: string;
};
const initial: Booking = {
  name: "",
  phone: "",
  vehicleId: "",
  date: "",
  time: "12:00",
};
const storageKey = "roshdy-booking-v2";

function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function foldLine(line: string) {
  let size = 0;
  let result = "";
  const encoder = new TextEncoder();
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    if (size + bytes > 75) {
      result += "\r\n ";
      size = 1;
    }
    result += character;
    size += bytes;
  }
  return result;
}

function downloadCalendar(booking: Booking) {
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d+Z$/, "Z");
  const date = booking.date.replace(/-/g, "");
  const time = booking.time.replace(/:/g, "");
  const file = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Roshdy Motors//Visit request//AR",
    "BEGIN:VEVENT",
    `UID:${date}-${time}@roshdy-preview`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${date}T${time}00`,
    "DURATION:PT30M",
    "SUMMARY:معاينة سيارة في معرض الحج رشدي",
    "DESCRIPTION:تذكير شخصي بطلب زيارة. يجب تأكيد الموعد مع المعرض قبل الحضور.",
    "STATUS:TENTATIVE",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(foldLine)
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob([file], { type: "text/calendar;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "roshdy-appointment.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function BookingForm({
  selectedVehicle,
  selectionVersion,
}: {
  selectedVehicle: string;
  selectionVersion: number;
}) {
  const [booking, setBooking] = useState<Booking>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const messageRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      const draft = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
      if (
        draft &&
        Object.keys(initial).every((key) => typeof draft[key] === "string")
      )
        setBooking(draft);
    } catch {
      /* The form remains usable when browser storage is unavailable. */
    }
  }, []);

  useEffect(() => {
    if (selectedVehicle) {
      setBooking((previous) => ({ ...previous, vehicleId: selectedVehicle }));
      setSubmitted(false);
    }
  }, [selectedVehicle, selectionVersion]);

  useEffect(() => {
    if (submitted) messageRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  function update(field: keyof Booking, value: string) {
    setBooking((previous) => ({ ...previous, [field]: value }));
    setError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (booking.name.trim().length < 2) {
      setError("من فضلك اكتب الاسم بشكل صحيح.");
      return;
    }
    const normalizedPhone = booking.phone
      .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
      .replace(/[\s()-]/g, "");
    if (!/^(?:\+?20|0)1[0125]\d{8}$/.test(normalizedPhone)) {
      setError("اكتب رقم موبايل مصري صحيح، مثل 01012345678.");
      return;
    }
    const date = new Date(`${booking.date}T${booking.time}`);
    if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) {
      setError("من فضلك اختر موعداً في المستقبل.");
      return;
    }
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(booking));
      setSaved(true);
    } catch {
      setSaved(false);
    }
    setSubmitted(true);
  }

  const vehicle = vehicles.find((car) => car.id === booking.vehicleId);
  const request = `مرحباً معرض الحج رشدي، أريد حجز موعد لمعاينة سيارة.\nالاسم: ${booking.name}\nالموبايل: ${booking.phone}\nالسيارة: ${vehicle?.name ?? "لم أحدد بعد"}\nالتاريخ: ${booking.date}\nالوقت: ${booking.time}\nبرجاء تأكيد الموعد.`;

  return (
    <section
      id="booking"
      className="booking-section"
      aria-labelledby="booking-title"
    >
      <div className="page-shell">
        <div className="booking-panel reveal">
          {submitted ? (
            <div className="booking-success">
              <span className="success-icon">
                <Check size={26} aria-hidden="true" />
              </span>
              <h2
                ref={messageRef}
                tabIndex={-1}
                id="booking-title"
                className="section-title"
              >
                طلب المعاينة جاهز
              </h2>
              <p className="section-description">
                {saved
                  ? "حفظنا طلبك خلال جلسة التصفح الحالية."
                  : "جهزنا تفاصيل طلبك."}{" "}
                لم يُرسل الطلب بعد؛ شاركه مع المعرض لتأكيد الموعد.
              </p>
              <div className="booking-summary">
                <CalendarDays size={21} aria-hidden="true" />
                <div>
                  <strong>
                    {new Intl.DateTimeFormat("ar-EG", {
                      dateStyle: "long",
                    }).format(new Date(`${booking.date}T${booking.time}`))}
                    ، <bdi>{booking.time}</bdi>
                  </strong>
                  <p>{vehicle?.name ?? "معاينة السيارات المتاحة"}</p>
                </div>
              </div>
              <div className="booking-success-actions">
                <a
                  className="button button-green"
                  href={whatsappLink(request)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  {showroom.whatsapp
                    ? "إرسال الطلب على واتساب"
                    : "مشاركة الطلب على واتساب"}
                </a>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => downloadCalendar(booking)}
                >
                  <Download size={17} aria-hidden="true" />
                  إضافة للتقويم
                </button>
                <button
                  className="text-button"
                  type="button"
                  onClick={() => setSubmitted(false)}
                >
                  <Pencil size={15} aria-hidden="true" />
                  تعديل البيانات
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="booking-heading">
                <h2 id="booking-title" className="section-title">
                  احجز موعد لمعاينة السيارة
                </h2>
                <p className="section-description">
                  سيب بياناتك واختار الوقت المناسب ليك، وخد أول خطوة لعربيتك
                  الجديدة.
                </p>
              </div>
              <form onSubmit={submit} className="booking-form">
                <label className="field">
                  <span>
                    الاسم بالكامل <em>*</em>
                  </span>
                  <span className="input-icon">
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      maxLength={80}
                      placeholder="اكتب اسمك بالكامل"
                      value={booking.name}
                      onChange={(event) => update("name", event.target.value)}
                    />
                    <UserRound size={17} aria-hidden="true" />
                  </span>
                </label>
                <label className="field">
                  <span>
                    رقم الموبايل <em>*</em>
                  </span>
                  <span className="input-icon">
                    <input
                      required
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      dir="ltr"
                      inputMode="tel"
                      placeholder="01XXXXXXXXX"
                      maxLength={20}
                      value={booking.phone}
                      onChange={(event) => update("phone", event.target.value)}
                    />
                    <Phone size={17} aria-hidden="true" />
                  </span>
                </label>
                <SelectField
                  label="السيارة المطلوبة"
                  id="booking-vehicle"
                  value={booking.vehicleId}
                  onChange={(value) => update("vehicleId", value)}
                >
                  <option value="">اختر السيارة</option>
                  {vehicles.map((car) => (
                    <option key={car.id} value={car.id}>
                      {car.name}
                    </option>
                  ))}
                </SelectField>
                <div className="booking-date-fields">
                  <label className="field">
                    <span>
                      تاريخ المعاينة <em>*</em>
                    </span>
                    <input
                      required
                      type="date"
                      name="date"
                      dir="ltr"
                      min={localDate()}
                      value={booking.date}
                      onChange={(event) => update("date", event.target.value)}
                    />
                  </label>
                  <SelectField
                    label="الوقت"
                    id="booking-time"
                    value={booking.time}
                    onChange={(value) => update("time", value)}
                  >
                    {[10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map(
                      (hour) => (
                        <option key={hour} value={`${hour}:00`}>
                          {hour > 12 ? hour - 12 : hour}:00{" "}
                          {hour >= 12 ? "مساءً" : "صباحاً"}
                        </option>
                      ),
                    )}
                  </SelectField>
                </div>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <button
                  className="button button-red booking-submit"
                  type="submit"
                >
                  <CalendarCheck size={18} aria-hidden="true" />
                  احجز موعد المعاينة
                </button>
                <p className="booking-note">
                  يتم تجهيز طلبك للمشاركة، ويتأكد الموعد بعد التواصل مع المعرض.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
