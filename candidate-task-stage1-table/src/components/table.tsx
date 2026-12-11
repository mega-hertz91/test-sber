import type { User, SortOrder } from "@/types"
import { useState, useMemo } from "react"
import { TableVirtuoso } from "react-virtuoso"
import { cn } from "@/lib/utils"

import { createVirtuosoTableComponents } from "@/components/table-components"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { StatusBadge } from "@/components/status-badge"
import { SortDesc } from "lucide-react"

export const MainTable = ({ users }: { users: User[] }) => {
  const [select, setSelect] = useState<User["id"][]>([])
  const [sortOrder, setSortOrder] = useState<SortOrder>({
    field: "id",
    direction: "asc",
  })

  /**
   * Метод сортировки по ключу. Если ключ совпадает с текущим, то меняем направление сортировки
   * @param key
   */
  const handleSort = (key: keyof User) => {
    setSortOrder((prev) => {
      if (prev.field === key) {
        return {
          field: key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        }
      }

      return { field: key, direction: "asc" }
    })
  }

  /**
   * Извлекаем ключи для отрисовки шапки таблицы
   */
  const userKeys = useMemo(
    () => (users.length ? (Object.keys(users[0]) as (keyof User)[]) : []),
    [users]
  )

  /**
   * Создаем единый источник правды для сортировки и стандартного потока
   */
  const sortedUsers = useMemo(() => {
    if (!sortOrder.field) return users

    const sorted = [...users].sort((a, b) => {
      const fieldA = a[sortOrder.field!]
      const fieldB = b[sortOrder.field!]

      if (fieldA < fieldB) return sortOrder.direction === "asc" ? -1 : 1
      if (fieldA > fieldB) return sortOrder.direction === "asc" ? 1 : -1
      return 0
    })

    return sorted
  }, [users, sortOrder])

  const components = useMemo(
      () => createVirtuosoTableComponents<User>(),
      []
    )

  return (
    <TableVirtuoso
      className="container mx-auto [&_table]:w-full"
      style={{ height: "100vh", width: "100%"}}
      data={sortedUsers}
      components={components}
      fixedHeaderContent={() => (
        <>
          <th>
            <Field orientation="horizontal" className="cursor-pointer">
              <Checkbox
                id="items-all"
                name="items-all"
                checked={select.length === users.length}
                onCheckedChange={(checked) => {
                  if (checked) setSelect(users.map((user) => user.id))
                  else setSelect([])
                }}
              />
              <FieldLabel htmlFor="items-all">
                <p className="sr-only">Выбрать все</p>
              </FieldLabel>
            </Field>
          </th>
          {users.length &&
            userKeys.map((key) => (
              <th
                key={key}
                className={cn("font-bold uppercase", {
                  ["bg-primary/5"]: sortOrder.field === key,
                })}
              >
                <div className="flex items-center justify-between">
                  <p>{key}</p>
                  <Button
                    variant="ghost"
                    className="cursor-pointer"
                    aria-label={`Сортировать по ${key}`}
                    title={`Сортировать по ${key}`}
                    onClick={() => handleSort(key)}
                  >
                    <SortDesc
                      className={cn("duration-150", {
                        "rotate-180":
                          sortOrder.field === key &&
                          sortOrder.direction === "asc",
                      })}
                    />
                  </Button>
                </div>
              </th>
            ))}
        </>
      )}
      itemContent={(_, item) => (
        <>
          <td className="py-2">
            <Field orientation="horizontal" className="cursor-pointer">
              <Checkbox
                id={`items-${item.id}`}
                name={`items-${item.id}`}
                checked={select.includes(item.id)}
                onCheckedChange={(checked) => {
                  if (checked) setSelect((prev) => [...prev, item.id])
                  else
                    setSelect((prev) => prev.filter((id) => id !== item.id))
                }}
              />
              <FieldLabel htmlFor={`items-${item.id}`}>
                <p className="sr-only">Выбрать</p>
              </FieldLabel>
            </Field>
          </td>
          {/** Обходим по кючам, чтобы поля были динамичческие в случае добавления других */}
          {userKeys.map((key) => (
            <td
              key={key}
              className={cn({
                ["bg-primary/5"]: sortOrder.field === key,
              })}
            >
              {key === "status" ? (
                <StatusBadge status={item[key]} />
              ) : (
                item[key]
              )}
            </td>
          ))}
        </>
      )}
    />
  )
}
