import type { WhatsAppTemplateData } from "@/types/booking";
import type { SettingsKeys } from "@/types/settings";
import { formatCurrency, formatDateRange } from "@/lib/utils";

export function buildWhatsAppMessage(data: WhatsAppTemplateData, template: string): string {
  return template
    .replace(/{name}/g, data.name)
    .replace(/{phone}/g, data.phone)
    .replace(/{seats}/g, data.seats.toString())
    .replace(/{trip_title}/g, data.trip_title)
    .replace(/{dates}/g, data.dates)
    .replace(/{price}/g, data.price)
    .replace(/{inclusions}/g, data.inclusions)
    .replace(/{exclusions}/g, data.exclusions)
    .replace(/{pack_list}/g, data.pack_list)
    .replace(/{meeting_point}/g, data.meeting_point)
    .replace(/{trip_url}/g, data.trip_url);
}

export function createWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = phoneNumber.replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function openWhatsApp(phoneNumber: string, message: string): void {
  const url = createWhatsAppUrl(phoneNumber, message);
  window.open(url, "_blank", "noopener,noreferrer");
}

export async function sendWhatsAppBooking(
  bookingData: WhatsAppTemplateData,
  settings: SettingsKeys
): Promise<{ success: boolean; url: string }> {
  const message = buildWhatsAppMessage(bookingData, settings.whatsapp_template);
  const url = createWhatsAppUrl(settings.whatsapp_number, message);

  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return { success: true, url };
}

export function prepareBookingWhatsAppData(
  booking: { name: string; phone: string; seats: number },
  trip: {
    title: string;
    start_date: string;
    end_date: string;
    price: number;
    inclusions: string | null;
    exclusions: string | null;
    pack_list: string | null;
    meeting_point: string | null;
    slug: string;
  },
  settings: SettingsKeys
): WhatsAppTemplateData {
  return {
    name: booking.name,
    phone: booking.phone,
    seats: booking.seats,
    trip_title: trip.title,
    dates: formatDateRange(trip.start_date, trip.end_date),
    price: formatCurrency(trip.price, settings.currency, settings.currency_symbol),
    inclusions: trip.inclusions || "—",
    exclusions: trip.exclusions || "—",
    pack_list: trip.pack_list || "—",
    meeting_point: trip.meeting_point || "—",
    trip_url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://rohithholidays.com"}/trips/${trip.slug}`,
  };
}
