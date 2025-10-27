"use client"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useStoreModal } from "@/hooks/use-store-modal"
import { useParams, useRouter } from "next/navigation";
import React, { useMemo, useState } from "react"
import { string } from "zod";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown, PlusCircle, Store as StoreIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
// import { string } from "zod";
// import { useStore } from "zustand"
/**
 * @typedef {import("@prisma/client").Store} Store
 */
/**
 * @typedef {React.ComponentPropsWithoutRef<typeof PopoverTrigger>} PopoverTriggerProps
 */
/**
 * @typedef {Object} StoreSwitcherProps
 * @property {Store[]} items --An array of store objects
 * @augments PopoverTriggerProps
 */
/**
 * @param {StoreSwitcherProps} props -An array of Store objects
 */



export default function StoreSwitcher({ className, items = [], ...props }) {
    const storeModal = useStoreModal();
    const params = useParams();
    const router = useRouter();


    const formatedItems = items.map((item) => ({
        label: item.name,
        value: item.id
    }))

    // const currentStore = formatedItems.map((item)=>item.value === params.storeId)
    const currentStore = useMemo(() => formatedItems.find((item) => item.value === params.storeId) || formatedItems[0], [formatedItems, params.storeId]);

    const [open, setOpen] = useState(false)
    const onStoreSelect = (store)=>{
        setOpen(false)
        router.push(`/${store.value}`)
    }
    return (
       <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
            <Button
            variant="outline"
            size="sm"
            role="combobox"
            aria-expanded={open}
            aria-label="Select a Store"
            className={cn("w-[200px] justify-between items-center", className)}

            >
                <StoreIcon className="mr-2 h-4 w-4"/>
                {currentStore?.label}
                <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50"/>
            </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
            <Command>
                <CommandList>
                    <CommandInput placeholder="Search the Store..."/>
                    <CommandEmpty>No Store Found...</CommandEmpty>
                    <CommandGroup heading="Stores">
                    {formatedItems.map((store)=>(
                        <CommandItem
                            key={store.value}
                            onSelect={()=>onStoreSelect(store)}
                            className="text-base"
                            >
                                <StoreIcon className="mr-2 h-4 w-4"/>
                                {store.label}
                                <Check
                                className={cn("ml-auto h-4 w-4",
                                currentStore?.value === store.value ? "opacity-100" : "opacity-0"
                                )}
                                />
                        </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
                <CommandSeparator/>
                <CommandList>
                    <CommandGroup>
                        <CommandItem
                        onSelect={()=>{
                            setOpen(false)
                            storeModal.onOpen();
                        }}
                        >
                            <PlusCircle className="mr-2 h-5 w-5"/>
                            Add a new store
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </Command>
        </PopoverContent>

       </Popover>
    )
}