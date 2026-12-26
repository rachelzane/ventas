export const money = (value: number) => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value || 0);
export const cleanPhone = (value: string) => value.replace(/\D/g, "");
