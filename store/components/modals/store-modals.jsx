"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { useState } from "react";

import { Modal } from "@/components/ui/modal";
import { useStoreModal } from "@/hooks/use-store-modal";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import axios from 'axios'
import toast from "react-hot-toast";

const formSchema = z.object({
  name: z.string().min(1),
});

const StoreModal = () => {
  const storeModal = useStoreModal();

  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (values) =>{
    console.log(values);
    try {
      setLoading(true);
      const response = await axios.post('/api/stores', values)
      console.log(response.data);
      toast.success("Store Created Successfully. Redirecting to Dashboard....")
      setTimeout(() => {
        window.location.assign(`/${response.data.id}`)
      }, 2000);
    } catch (error) {
      toast.error(error || "Something went wrong")
      console.log(error);
    } finally {
      setLoading(false);
    }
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
             render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input disabled={loading} {...field} placeholder="E-commerce"/>
                </FormControl>
                <FormMessage/>
              </FormItem>
            )}
            />

            <div className="pt-6 space-x-2 flex item-center justify-center">
              <Button disabled={loading} variant={"outline"} onClick={storeModal.onClose}>Cancel</Button>
              <Button disabled={loading} type="submit">Continue</Button>
            </div>
          </form>
        </Form>
      </div>
      </div>
    </Modal>
  );
};

export default StoreModal;
