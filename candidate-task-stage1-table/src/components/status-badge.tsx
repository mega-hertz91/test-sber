import type { UserStatus } from "@/types"

export const StatusBadge = ({ status }: { status: UserStatus }) => {
  switch (status) {
    case "Работает":
      return <span className="bg-green-100 text-green-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-green-200/80 dark:text-green-900">{status}</span>
    case "В отпуске":
      return <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200/80 dark:text-blue-800">{status}</span>
    case "Уволен":
      return <span className="bg-red-100 text-red-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-red-200 dark:text-red-900">{status}</span>
    case "На испытательном сроке":
      return <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-yellow-200/80 dark:text-yellow-900">{status}</span>
    default:
      return null
  }
}
