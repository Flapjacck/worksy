export const PLATFORM_FEE = 0.15
export const WORKER_DEPOSIT = 10

export function calcWorkerPayout(payAmount: number): number {
  return Math.round(payAmount * (1 - PLATFORM_FEE) * 100) / 100
}

export function calcPlatformFee(payAmount: number): number {
  return Math.round(payAmount * PLATFORM_FEE * 100) / 100
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(amount)
}
