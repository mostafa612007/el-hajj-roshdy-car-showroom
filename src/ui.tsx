import { useEffect, useRef } from "react";
import type { ReactNode, SVGProps } from "react";
import { CarFront, ChevronDown, X } from "lucide-react";

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-4.7a8.5 8.5 0 1 1 15.9-4.3Z" />
      <path d="m8.3 7.4 1.5-.4 1.2 2.8-1.1 1.1a8 8 0 0 0 3.2 3.1l1-1 2.7 1.2-.5 1.6c-.2.5-.8.8-1.4.7-4.3-.5-7.1-3.4-7.5-7.5 0-.7.4-1.3.9-1.6Z" />
    </svg>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#home" className="brand" onClick={onClick}>
      <span className="brand-icon">
        <CarFront size={25} strokeWidth={2.1} aria-hidden="true" />
      </span>
      <span className="brand-wordmark">
        <strong>معرض الحج رشدي</strong>
        <small>ثقة تستحقها.. وسيارة تستاهلها</small>
      </span>
      <span className="sr-only">الرئيسية</span>
    </a>
  );
}

export function SelectField({
  label,
  id,
  children,
  value,
  onChange,
  className = "",
}: {
  label: string;
  id: string;
  children: ReactNode;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>{label}</label>
      <span className="select-wrap">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {children}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </span>
    </div>
  );
}

export function Modal({
  children,
  onClose,
  wide = false,
}: {
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    const trigger = document.activeElement;
    el?.showModal();
    return () => {
      el?.close();
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`modal${wide ? " modal-wide" : ""}`}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="إغلاق النافذة"
        >
          <X size={21} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
