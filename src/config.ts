export const showroom = {
  name: "معرض الحج رشدي",
  phone: (import.meta.env.VITE_SHOWROOM_PHONE as string | undefined) ?? "",
  whatsapp:
    (import.meta.env.VITE_SHOWROOM_WHATSAPP as string | undefined) ?? "",
  address:
    (import.meta.env.VITE_SHOWROOM_ADDRESS as string | undefined) ||
    "القاهرة، مصر",
  mapUrl:
    (import.meta.env.VITE_SHOWROOM_MAP_URL as string | undefined) ||
    "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B9%D8%B1%D8%B6+%D8%A7%D9%84%D8%AD%D8%AC+%D8%B1%D8%B4%D8%AF%D9%8A+%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA",
};

export function whatsappLink(message: string) {
  const number = showroom.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
