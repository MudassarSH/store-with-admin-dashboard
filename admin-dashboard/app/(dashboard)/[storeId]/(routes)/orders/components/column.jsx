"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox"

// This object is used to define the shape of our data.
// We're using typeof to create a runtime check for the Payment shape.
const OrderColumn = {
  id: "",
  phone: "",
  address: "",
  products: "",
  totalPrice: '',
  createdAt: "",
  updatedAt: "",
  isPaid: false,
};

// Function to validate the Payment shape
function isValidOrder(order) {
  return (
    typeof order.id === 'string' &&
    typeof order.phone === 'string' &&
    typeof order.address === 'string' &&
    typeof order.products === 'string' &&
    typeof order.totalPrice === 'string' &&
    typeof order.isPaid === 'boolean' &&
    typeof order.createdAt === 'string' &&
    typeof order.updatedAt === 'string'
  );
}

// We can't use the type keyword in JavaScript, so we'll create a function
// that checks if an object matches the Payment shape
function assertOrder(obj) {
  if (!isValidOrder(obj)) {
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
    accessorKey: "products",
    header: "Products",
  },
  {
    accessorKey: "totalPrice",
    header: "Total Price",
  },
  {
    accessorKey: "isPaid",
    header: "Paid",
  },
  {
    accessorKey: "phone",
    header: "Phone Number",
  },
  {
    accessorKey: "address",
    header: "Address",
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
        Order Creation Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Updation Date",
  },

]

export {OrderColumn, assertOrder };
