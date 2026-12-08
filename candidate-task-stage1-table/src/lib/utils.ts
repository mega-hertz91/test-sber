export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const debounce = (func: (...args: unknown[]) => void, wait: number) => {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return (...args: unknown[]) => {
    if (timeout) clearTimeout(timeout)

    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

export { cn } from "cn"
