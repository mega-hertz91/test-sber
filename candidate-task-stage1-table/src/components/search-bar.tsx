import { type ChangeEvent } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { X } from "lucide-react"

export const SearchBar = ({
  search,
  setSearch,
}: {
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
}) => {
  return (
    <form className="relative my-4">
      <FieldGroup>
        <Field>
          <FieldLabel form="search">Поиск по фио и подразделению</FieldLabel>
          <Input
            id="search"
            type="text"
            placeholder="Search by name or department"
            className="w-full"
            value={search}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setSearch(e.target.value)
            }
          />
        </Field>
      </FieldGroup>
      {search.length !== 0 && (
        <Button
          variant="ghost"
          type="reset"
          aria-label="Сбросить"
          title="Сбросить"
          className="absolute bottom-0 right-0 cursor-pointer"
          onClick={() => setSearch("")}
        >
          <X />
        </Button>
      )}
    </form>
  )
}
