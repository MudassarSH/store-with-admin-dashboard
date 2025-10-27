"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox"
import { CellAction } from "./cell-action";

// This object is used to define the shape of our data.
// We're using typeof to create a runtime check for the Payment shape.
const ProductColumn = {
  id: "",
  name: "",
  price: "",
  category: "",
  size: "",
  color: "",
  isFeatured: false,
  isArchived: false,
  createdAt: "",
  updatedAt: ""
};

// Function to validate the Payment shape
function isValidProduct(product) {
  return (
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.price === 'string' &&
    typeof product.category === 'string' &&
    typeof product.size === 'string' &&
    typeof product.color === 'string' &&
    typeof product.isFeatured === 'boolean' &&
    typeof product.isArchived === 'boolean' &&
    typeof product.createdAt === 'string' &&
    typeof product.imageUrl === 'string'
  );
}

// We can't use the type keyword in JavaScript, so we'll create a function
// that checks if an object matches the Payment shape
function assertProduct(obj) {
  if (!isValidProduct(obj)) {
    throw new Error('Invalid Payment object');
  }
  return obj;
}

export const columns = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "price",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Price
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "size",
    header: "Size",
  },
  {
    accessorKey: "color",
    header: "Color",
    cell: ({ row }) => (
      <div className="flex items-center gap-x-2">
        {row.original.color}
        <div
          className="h-6 w-6 rounded-full border"
          style={{ backgroundColor: row.original.color }}
        />
      </div>
    )
  },
{
  accessorKey: "isFeatured",
    header: "Featured",
  },
{
  accessorKey: "isArchived",
    header: "Archived",
  },
{
  accessorKey: "createdAt",
    header: "Creation Date",
  },
{
  id: "action",
    cell: ({ row }) => <CellAction data={row.original} />
}
]
// .map(column => {
//   // Ensure each column matches the ColumnDef shape
//   if (typeof column.accessorKey !== 'string' || typeof column.header !== 'string') {
//     throw new Error('Invalid column definition');
//   }
//   return column;
// });

// // Runtime type check for columns
// if (!Array.isArray(columns) || columns.some(column => !column.accessorKey || !column.header)) {
//   throw new Error('columns must be an array of ColumnDef objects');
// }

export { ProductColumn, assertProduct };
