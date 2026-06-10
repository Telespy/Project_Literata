// Pequenos utilitários de formatação compartilhados pela UI.

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatPriceFrom(value: number): string {
  // Valores < 1 representam preço por palavra; o resto é preço fechado.
  if (value < 1) {
    return `R$ ${value.toFixed(2).replace(".", ",")} / palavra`;
  }
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export function formatNumber(value: number): string {
  return value.toLocaleString("pt-BR");
}
