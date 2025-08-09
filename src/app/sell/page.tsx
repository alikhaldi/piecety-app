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

const formSchema = z.object({
  partName: z.string().min(5, { message: "Le nom de la pièce doit comporter au moins 5 caractères." }),
  description: z.string().min(20, { message: "La description doit comporter au moins 20 caractères." }),
  price: z.coerce.number().positive({ message: "Le prix doit être un nombre positif." }),
  stock: z.coerce.number().int().min(1, { message: "Le stock doit être d'au moins 1." }),
  make: z.string({ required_error: "Veuillez sélectionner une marque." }),
  model: z.string({ required_error: "Veuillez sélectionner un modèle." }),
  year: z.string({ required_error: "Veuillez sélectionner une année." }),
  category: z.string({ required_error: "Veuillez sélectionner une catégorie." }),
});

export default function SellPage() {
  const [selectedMake, setSelectedMake] = useState<string>("");
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      partName: "",
      description: "",
      stock: 1,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Pièce mise en vente!",
      description: "Votre pièce a été ajoutée à notre marché.",
    });
    form.reset();
    setSelectedMake("");
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Vendre une pièce détachée</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="partName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom de la pièce</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Plaquettes de frein avant Brembo" {...field} />
                    </FormControl>
                    <FormDescription>Soyez aussi précis que possible.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Décrivez l'état de la pièce, sa compatibilité, etc."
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
                      <FormLabel>Prix (DZD)</FormLabel>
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
                      <FormLabel>Quantité en stock</FormLabel>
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
                      <FormLabel>Marque</FormLabel>
                      <Select onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedMake(value);
                        form.setValue("model", "");
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Choisir..." /></SelectTrigger>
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
                      <FormLabel>Modèle</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} disabled={!selectedMake}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Choisir..." /></SelectTrigger>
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
                      <FormLabel>Année</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Choisir..." /></SelectTrigger>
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
                      <FormLabel>Catégorie</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Choisir..." /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map(cat => <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <div>
                <FormLabel>Photos de la pièce</FormLabel>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-input px-6 py-10">
                    <div className="text-center">
                        <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                        <div className="mt-4 flex text-sm leading-6 text-muted-foreground">
                            <label htmlFor="file-upload" className="relative cursor-pointer rounded-md bg-background font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:text-primary/80">
                                <span>Télécharger un fichier</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple/>
                            </label>
                            <p className="pl-1">ou glisser-déposer</p>
                        </div>
                        <p className="text-xs leading-5 text-muted-foreground">PNG, JPG, GIF jusqu'à 10MB</p>
                    </div>
                </div>
               </div>

              <Button type="submit" size="lg" className="w-full font-bold" variant="accent">Mettre en vente</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
