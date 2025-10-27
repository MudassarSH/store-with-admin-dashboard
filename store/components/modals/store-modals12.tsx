"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";

import { Modal } from "@/components/ui/modal";
import { useStoreModal } from "@/hooks/use-store-modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { FORMERR } from "dns";

const formSchema = z.object({
  name: z.string().min(1),
});

const StoreModal = () => {
  const storeModal = useStoreModal();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) =>{
    console.log(values);
    //Todo Create Store On submit
  }

  return (
    <Modal
      title="Create Store"
      description="Add a new store to manage the products and categories"
      isOpen={storeModal.isOpen}
      onClose={storeModal.onClose}
    >
      <div>

      <div className="space-y-4 py-2 pb-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
             control={form.control}
             name="name"
             render={({ field, fieldState, formState }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="E-commerce"/>
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
            />
            <div className="pt-6 space-x-2 flex item-center justify-center">
              <Button variant={"outline"} onClick={storeModal.onClose}>Cancel</Button>
              <Button type="submit">Continue</Button>
            </div>
          </form>
        </Form>
      </div>
      </div>
    </Modal>
  );
};

export default StoreModal;
