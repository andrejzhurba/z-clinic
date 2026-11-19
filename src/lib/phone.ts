/**
 * Маска телефона для формы записи (Украина): +380 (67) 123-45-67.
 * Храним только цифры, форматируем на лету.
 */

export function digitsOnly(value: string): string {
  let digits = value.replace(/\D+/g, "");
  if (digits.startsWith("8380")) digits = digits.slice(1);
  if (digits.startsWith("80")) digits = "380" + digits.slice(2);
  if (digits.startsWith("0")) digits = "380" + digits.slice(1);
  if (!digits.startsWith("380")) digits = "380" + digits;
  return digits.slice(0, 12);
}

export function formatPhone(value: string): string {
  const d = digitsOnly(value);
  if (d.length === 0) return "";
  const rest = d.slice(3); // цифры после 380
  let out = "+380";
  if (rest.length > 0) out += " (" + rest.slice(0, 2);
  if (rest.length >= 2) out += ")";
  if (rest.length > 2) out += " " + rest.slice(2, 5);
  if (rest.length > 5) out += "-" + rest.slice(5, 7);
  if (rest.length > 7) out += "-" + rest.slice(7, 9);
  return out;
}

/** Нормализованный вид для бэкенда: +380XXXXXXXXX */
export function normalizePhone(value: string): string {
  const d = digitsOnly(value);
  return d.length === 12 ? `+${d}` : value;
}
