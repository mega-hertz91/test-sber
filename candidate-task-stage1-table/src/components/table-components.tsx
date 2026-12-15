import { forwardRef,  } from "react"
import type { TableComponents } from "react-virtuoso"
import { cn } from "cn"

import { TableRow, TableHeader, TableBody } from "./ui/table"

export const createVirtuosoTableComponents = <T = unknown>() => {
  const VirtuosoTableComponents: TableComponents<T> = {
    // Используем чистый <table> со стилями из shadcn, без лишнего div-контейнера
    Table: ({ style, ...props }) => (
      <table
        {...props}
        style={style}
        className={cn('w-full caption-bottom text-sm')}
      />
    ),
    // Обязательно прокидываем ref для TableHead и TableBody
    TableHead: forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
      ({ className, ...props }, ref) => (
        <TableHeader
          ref={ref}
          className={cn('bg-background sticky top-0 z-10 shadow-sm', className)}
          {...props}
        />
      )
    ),
    TableRow: ({ item: _item, ...props }) => <TableRow {...props} />,
    TableBody: forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
      ({ className, ...props }, ref) => (
        <TableBody ref={ref} className={className} {...props} />
      )
    ),
  };

  return VirtuosoTableComponents;
}
