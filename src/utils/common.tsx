import moment from 'moment';

export const currencyFormat = (
  value: string | number | null | undefined,
  usingText = true,
  prefix: string = "Rp",
  nullText = "-"
): string => {
  const p = usingText ? prefix : "";

  const num =
    typeof value === "string" ? parseInt(value.replace(/[^\d]/g, "")) : value;

  if (isNaN(num as number)) return nullText;

  return `${p}${new Intl.NumberFormat("id-ID").format(num as number)}`;
};

export function dateFormat(v: string | number | Date | null | undefined, format: string = 'DD/MM/YYYY HH:mm', nullText: string = '-'): string {
  const date = moment(v);

  // Kalau invalid → return nullText
  if (!date.isValid()) return nullText;

  const year = date.format('YYYY');
  if (year === '0001' || year === '1970') {
    return nullText;
  }

  return date.format(format);
}
