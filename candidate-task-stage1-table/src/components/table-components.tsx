"use client"

import * as React from "react"
import { type TableComponents } from "react-virtuoso"
import { cn } from "@/lib/utils"

/**
 * Создает типизированный набор компонентов для TableVirtuoso,
 * визуально идентичный стандартному shadcn/ui Table.
 */
export function createVirtuosoTableComponents<
  TData = unknown,
  TContext = unknown,
>(): TableComponents<TData, TContext> {
  const Scroller = React.forwardRef<
    HTMLDivElement,
    React.ComponentPropsWithoutRef<"div">
  >(({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="table-container"
      className={cn(
        "relative w-full overflow-x-auto rounded-md border",
        className
      )}
      {...props}
    />
  ))
  Scroller.displayName = "VirtuosoScroller"

  const Table: TableComponents<TData, TContext>["Table"] = ({
    className,
    ...props
  }) => (
    <table
      data-slot="table"
      className={cn(
        "w-full caption-bottom text-sm border-separate border-spacing-0 p-2",
        className
      )}
      {...props}
    />
  )

  const TableHead = React.forwardRef<
    HTMLTableSectionElement,
    React.ComponentPropsWithoutRef<"thead">
  >(({ className, ...props }, ref) => (
    <thead
      ref={ref}
      data-slot="table-header"
      className={cn(
        "sticky top-0 z-10 bg-background [&_tr]:border-b",
        className
      )}
      {...props}
    />
  ))
  TableHead.displayName = "VirtuosoTableHead"

  const TableBody = React.forwardRef<
    HTMLTableSectionElement,
    React.ComponentPropsWithoutRef<"tbody">
  >(({ className, ...props }, ref) => (
    <tbody
      ref={ref}
      data-slot="table-body"
      className={cn("[&_tr:last-child_td]:border-b-0", className)}
      {...props}
    />
  ))
  TableBody.displayName = "VirtuosoTableBody"

  const TableFoot = React.forwardRef<
    HTMLTableSectionElement,
    React.ComponentPropsWithoutRef<"tfoot">
  >(({ className, ...props }, ref) => (
    <tfoot
      ref={ref}
      data-slot="table-footer"
      className={cn(
        "sticky bottom-0 z-10 bg-muted/80 backdrop-blur-xs font-medium [&_td]:border-t",
        className
      )}
      {...props}
    />
  ))
  TableFoot.displayName = "VirtuosoTableFoot"

  // Деструктурируем item и context, чтобы React не ругался на неизвестные DOM-атрибуты
  const TableRow: TableComponents<TData, TContext>["TableRow"] = ({
    className,
    item: _item,
    context: _context,
    ...props
  }) => (
    <tr
      data-slot="table-row"
      className={cn(
        "transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        "[&_td]:border-b [&_th]:border-b",
        className
      )}
      {...props}
    />
  )

  const FillerRow: TableComponents<TData, TContext>["FillerRow"] = ({
    height,
  }) => (
    <tr aria-hidden="true" className="pointer-events-none">
      <td style={{ height, padding: 0, border: 0 }} />
    </tr>
  )

  const EmptyPlaceholder: TableComponents<
    TData,
    TContext
  >["EmptyPlaceholder"] = ({ context: _context }) => (
    <tbody>
      <tr>
        <td
          colSpan={999}
          className="h-24 text-center text-muted-foreground"
        >
          Нет данных для отображения
        </td>
      </tr>
    </tbody>
  )

  return {
    Scroller,
    Table,
    TableHead,
    TableBody,
    TableFoot,
    TableRow,
    FillerRow,
    EmptyPlaceholder,
  }
}
