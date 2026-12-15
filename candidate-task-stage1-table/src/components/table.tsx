import type { User, SortOrder } from "@/types"
import { useState, useMemo } from "react"
import { TableVirtuoso } from "react-virtuoso"
import { cn } from "@/lib/utils"

import { createVirtuosoTableComponents } from "@/components/table-components"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { StatusBadge } from "@/components/status-badge"
import { SortDesc, SortAsc } from "lucide-react"
import { TableRow, TableHead, TableCell } from "./ui/table"

const orderDirections: string[] = ['', 'asc', 'desc']

export const MainTable = ({ users }: { users: User[] }) => {
  const [select, setSelect] = useState<User["id"][]>([])
  const [orderDirection, setOrderDirection] = useState<number>(0)
  const [sortOrder, setSortOrder] = useState<SortOrder>({ field: "" as keyof User, direction: "" })

  /**
   * Метод сортировки по ключу. Если ключ совпадает с текущим, то меняем направление сортировки
   * @param key
   */
  const handleSort = (key: keyof User, direction: SortOrder['direction']) => {
    setSortOrder((prev) => {
      if (prev.field === key) {
        return {
          field: key,
          direction,
        }
      }

      return { field: key, direction }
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
    if (!sortOrder.field || !sortOrder.direction) return users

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
      style={{ height: "80vh", width: "100%"}}
      data={sortedUsers}
      components={components}
      fixedHeaderContent={() => (
        <TableRow>
          <TableHead className="w-10">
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
          </TableHead>
          {users.length &&
            userKeys.map((key) => (
              <TableHead
                key={key}
                className={cn("font-bold uppercase", {
                  ["bg-primary/5"]: sortOrder.field === key && sortOrder.direction !== "",
                })}
              >
                <div className="flex items-center justify-between">
                  <p>{key}</p>
                  <Button
                    variant={`${sortOrder.field === key && sortOrder.direction !== "" ? "default" : "ghost"}`}
                    className="cursor-pointer size-7"
                    aria-label={`Сортировать по ${key}`}
                    title={`Сортировать по ${key}`}
                    onClick={() => {
                      setOrderDirection((prev) => (prev + 1) % orderDirections.length)
                      handleSort(key, orderDirections[(orderDirection + 1) % orderDirections.length] as SortOrder['direction'])
                    }}
                  >
                    {sortOrder.field === key && sortOrder.direction === "asc" && <SortAsc fill="bg-primary" size={16} />}
                    {sortOrder.field === key && sortOrder.direction === "desc" && <SortDesc size={16} />}
                    {sortOrder.field === key && sortOrder.direction === "" && <SortAsc size={16} />}
                    {sortOrder.field !== key && <SortAsc size={16} />}
                  </Button>
                </div>
              </TableHead>
            ))}
        </TableRow>
      )}
      itemContent={(_, item) => (
        <>
          <TableCell className="w-[5%]">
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
          </TableCell>
          {/** Обходим по кючам, чтобы поля были динамичческие в случае добавления других */}
          {userKeys.map((key) => (
            <TableCell
              key={key}
              className={cn("w-[22.5%]",{
                ["bg-primary/5"]: sortOrder.field === key && sortOrder.direction !== "",
                ["w-[5%]"]: key === "id",
              })}
            >
              {key === "status" ? (
                <StatusBadge status={item[key]} />
              ) : (
                item[key]
              )}
            </TableCell>
          ))}
        </>
      )}
    />
  )
}
