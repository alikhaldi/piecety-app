"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { makes, modelsByMake, years, categories } from "@/lib/data";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud } from "lucide-react";
import { useTranslations } from "next-intl";

const formSchema = z.object({
  partName: z.string().min(5, { message: "Part name must be at least 5 characters." }),
  description: z.string().min(20, { message: "Description must be at least 20 characters." }),
  price: z.coerce.number().positive({ message: "Price must be a positive number." }),
  stock: z.coerce.number().int().min(1, { message: "Stock must be at least 1." }),
  make: z.string({ required_error: "Please select a make." }),
  model: z.string({ required_error: "Please select a model." }),
  year: z.string({ required_error: "Please select a year." }),
  category: z.string({ required_error: "Please select a category." }),
});

export default function SellPage() {
  const t = useTranslations('Sell');
  const tCat = useTranslations('Categories');
  const [selectedMake, setSelectedMake] = useState<string>("");
  const { toast } = useToast();
  
  const dynamicFormSchema = z.object({
      partName: z.string().min(5, { message: t('validation.partNameMin') }),
      description: z.string().min(20, { message: t('validation.descriptionMin') }),
      price: z.coerce.number().positive({ message: t('validation.pricePositive') }),
      stock: z.coerce.number().int().min(1, { message: t('validation.stockMin') }),
      make: z.string({ required_error: t('validation.makeRequired') }),
      model: z.string({ required_error: t('validation.modelRequired') }),
      year: z.string({ required_error: t('validation.yearRequired') }),
      category: z.string({ required_error: t('validation.categoryRequired') }),
  });


  const form = useForm<z.infer<typeof dynamicFormSchema>>({
    resolver: zodResolver(dynamicFormSchema),
    defaultValues: {
      partName: "",
      description: "",
      stock: 1,
    },
  });

  function onSubmit(values: z.infer<typeof dynamicFormSchema>) {
    console.log(values);
    toast({
      title: t('toast.title'),
      description: t('toast.description'),
    });
    form.reset();
    setSelectedMake("");
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">{t('title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="partName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('partNameLabel')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('partNamePlaceholder')} {...field} />
                    </FormControl>
                    <FormDescription>{t('partNameDescription')}</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('descriptionLabel')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('descriptionPlaceholder')}
                        className="resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('priceLabel')}</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('stockLabel')}</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FormField
                  control={form.control}
                  name="make"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('makeLabel')}</FormLabel>
                      <Select onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedMake(value);
                        form.setValue("model", "");
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder={t('selectPlaceholder')} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {makes.map(make => <SelectItem key={make} value={make}>{make}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="model"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('modelLabel')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} disabled={!selectedMake}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder={t('selectPlaceholder')} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {modelsByMake[selectedMake]?.map(model => <SelectItem key={model} value={model}>{model}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="year"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('yearLabel')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder={t('selectPlaceholder')} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {years.map(year => <SelectItem key={year} value={String(year)}>{year}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('categoryLabel')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder={t('selectPlaceholder')} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map(cat => <SelectItem key={cat.name} value={cat.name}>{tCat(cat.name as any)}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <div>
                <FormLabel>{t('photosLabel')}</FormLabel>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-input px-6 py-10">
                    <div className="text-center">
                        <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                        <div className="mt-4 flex text-sm leading-6 text-muted-foreground">
                            <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-background font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:text-primary/80">
                                <span>{t('uploadFile')}</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple/>
                            </label>
                            <p className="pl-1 rtl:pr-1">{t('dragAndDrop')}</p>
                        </div>
                        <p className="text-xs leading-5 text-muted-foreground">{t('fileTypes')}</p>
                    </div>
                </div>
               </div>

              <Button type="submit" size="lg" className="w-full font-bold" variant="accent">{t('submitButton')}</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
