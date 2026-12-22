import { useState } from "react";
import { ArrowLeft, Info } from "lucide-react";
import { formatNumber, vehicles } from "./vehicles";
import { SelectField } from "./ui";

export function calculateFinance(
  price: number,
  depositPercent: number,
  months: number,
) {
  const deposit = (price * depositPercent) / 100;
  const principal = price - deposit;
  const interest = (principal * 0.165 * months) / 12;
  return {
    deposit,
    principal,
    monthly: (principal + interest) / months,
    interest,
  };
}

export default function FinanceCalculator({
  onEnquire,
}: {
  onEnquire: (message: string) => void;
}) {
  const [vehicleId, setVehicleId] = useState(vehicles[0].id);
  const [depositPercent, setDepositPercent] = useState(30);
  const [months, setMonths] = useState(60);
  const vehicle = vehicles.find((car) => car.id === vehicleId) ?? vehicles[0];
  const result = calculateFinance(vehicle.price, depositPercent, months);

  function enquire() {
    onEnquire(
      `مرحباً معرض الحج رشدي، أود الاستفسار عن تقسيط ${vehicle.name}.\nسعر السيارة: ${formatNumber(vehicle.price)} ج.م\nالمقدم: ${formatNumber(result.deposit)} ج.م (${depositPercent}%)\nمدة التقسيط: ${months} شهراً\nالقسط التقديري: ${formatNumber(result.monthly)} ج.م\nأرجو إرسال العرض النهائي والشروط.`,
    );
  }

  return (
    <section
      id="finance"
      className="finance-section"
      aria-labelledby="finance-title"
    >
      <div className="page-shell">
        <div className="finance-panel reveal">
          <div className="finance-controls">
            <h2 id="finance-title" className="section-title">
              حاسبة التقسيط التقريبية
            </h2>
            <p className="section-description">
              خطط لميزانيتك واختار نظام التقسيط اللي يناسبك بكل سهولة.
            </p>
            <div className="finance-fields">
              <SelectField
                label="اختر السيارة"
                id="finance-vehicle"
                value={vehicleId}
                onChange={setVehicleId}
              >
                {vehicles.map((car) => (
                  <option value={car.id} key={car.id}>
                    {car.name} - {formatNumber(car.price)} ج.م
                  </option>
                ))}
              </SelectField>
              <div className="deposit-field">
                <div className="deposit-heading">
                  <label htmlFor="deposit-range">قيمة المقدم</label>
                  <output htmlFor="deposit-range">
                    <bdi>{formatNumber(result.deposit)}</bdi> ج.م{" "}
                    <span>
                      (<bdi>{depositPercent}%</bdi>)
                    </span>
                  </output>
                </div>
                <input
                  id="deposit-range"
                  type="range"
                  min="10"
                  max="80"
                  step="5"
                  value={depositPercent}
                  aria-valuetext={`${depositPercent} بالمئة، ${formatNumber(result.deposit)} جنيه`}
                  onChange={(event) =>
                    setDepositPercent(Number(event.target.value))
                  }
                  style={{
                    background: `linear-gradient(to left, var(--red) ${((depositPercent - 10) / 70) * 100}%, #e9eaec ${((depositPercent - 10) / 70) * 100}%)`,
                  }}
                />
                <div className="range-labels">
                  <span>10%</span>
                  <span>80%</span>
                </div>
              </div>
              <SelectField
                label="مدة التقسيط"
                id="finance-duration"
                value={String(months)}
                onChange={(value) => setMonths(Number(value))}
              >
                {[12, 24, 36, 48, 60, 72, 84].map((duration) => (
                  <option value={duration} key={duration}>
                    {duration / 12} {duration === 12 ? "سنة" : "سنوات"} (
                    {duration} شهر)
                  </option>
                ))}
              </SelectField>
            </div>
            <p className="finance-disclaimer">
              <Info size={14} aria-hidden="true" /> تقدير بعائد سنوي ثابت 16.5%،
              دون رسوم أو تأمين. الشروط النهائية يحددها الممول.
            </p>
          </div>
          <div className="finance-result">
            <p>القسط الشهري المتوقع</p>
            <output
              className="monthly-payment"
              aria-live="polite"
              aria-atomic="true"
            >
              <bdi>{formatNumber(result.monthly)}</bdi>
              <span>ج.م</span>
            </output>
            <span className="monthly-caption">
              شهرياً على مدار <bdi>{months}</bdi> شهر
            </span>
            <dl>
              <div>
                <dt>سعر السيارة</dt>
                <dd>
                  <bdi>{formatNumber(vehicle.price)}</bdi> ج.م
                </dd>
              </div>
              <div>
                <dt>المقدم ({depositPercent}%)</dt>
                <dd>
                  <bdi>{formatNumber(result.deposit)}</bdi> ج.م
                </dd>
              </div>
              <div>
                <dt>المبلغ الممول</dt>
                <dd>
                  <bdi>{formatNumber(result.principal)}</bdi> ج.م
                </dd>
              </div>
            </dl>
            <button
              className="button button-red"
              type="button"
              onClick={enquire}
            >
              استفسر عن التقسيط <ArrowLeft size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
