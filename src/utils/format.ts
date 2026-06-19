export function formatDate(date: string | null) {
  if (!date) return 'Data não informada';
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}

export function joinNames(items: { name: string }[] | undefined, fallback = 'Não informado') {
  return items?.length ? items.map((item) => item.name).join(', ') : fallback;
}
