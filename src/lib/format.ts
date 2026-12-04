export function formatCurrencySyp(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000
    const formatted =
      millions % 1 === 0
        ? millions.toLocaleString('ar')
        : millions.toLocaleString('ar', { maximumFractionDigits: 1 })
    return `${formatted}M ل.س`
  }
  return `${amount.toLocaleString('ar')} ل.س`
}

export function formatOrderNumber(n: number): string {
  return `#${n.toLocaleString('en-US')}`
}