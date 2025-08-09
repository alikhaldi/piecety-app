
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
import { algeria_states, citiesByState } from "@/lib/locations";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import { useRouter } from "@/i18n";
import { locales } from '@/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function SellPage() {
  const t = useTranslations('Sell');
  const tCat = useTranslations('Categories');
  const tBrowser = useTranslations('PartsBrowser');
  const [selectedMake, setSelectedMake] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const formSchema = z.object({
    partName: z.string().min(5, { message: t('validation.partNameMin') }),
    description: z.string().min(20, { message: t('validation.descriptionMin') }),
    price: z.coerce.number().positive({ message: t('validation.pricePositive') }),
    stock: z.coerce.number().int().min(1, { message: t('validation.stockMin') }),
    make: z.string({ required_error: t('validation.makeRequired') }),
    model: z.string({ required_error: t('validation.modelRequired') }),
    year: z.string({ required_error: t('validation.yearRequired') }),
    category: z.string({ required_error: t('validation.categoryRequired') }),
    condition: z.enum(['new', 'used'], { required_error: "Please select a condition."}),
    state: z.string({ required_error: "Please select a state."}),
    city: z.string({ required_error: "Please select a city."}),
  });


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      partName: "",
      description: "",
      stock: 1,
      condition: "new",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newFiles = [...imageFiles, ...files].slice(0, 5);
      setImageFiles(newFiles);

      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setImagePreviews(newPreviews);
    }
  };

  const removeImage = (index: number) => {
    const newFiles = [...imageFiles];
    newFiles.splice(index, 1);
    setImageFiles(newFiles);

    const newPreviews = [...imagePreviews];
    newPreviews.splice(index, 1);
    setImagePreviews(newPreviews);
  };
  
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    if (!auth.currentUser) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "You must be logged in to sell a part.",
        });
        setIsSubmitting(false);
        return;
    }

    if (imageFiles.length === 0) {
        toast({
            variant: "destructive",
            title: "Image Error",
            description: "Please upload at least one image.",
        });
        setIsSubmitting(false);
        return;
    }

    try {
        const imageUrls = await Promise.all(
            imageFiles.map(async (file) => {
                const storage = getStorage();
                const storageRef = ref(storage, `parts/${Date.now()}-${file.name}`);
                await uploadBytes(storageRef, file);
                return await getDownloadURL(storageRef);
            })
        );

        const { state, city, ...restOfValues } = values;
        
        await addDoc(collection(db, "parts"), {
            ...restOfValues,
            location: `${city}, ${state}`, // Combine for display and simple search
            state: state,
            city: city,
            imageUrls,
            imageUrl: imageUrls[0], // for thumbnail
            sellerId: auth.currentUser.uid,
            createdAt: serverTimestamp(),
            // Mock data for missing fields from your type
            seller: { name: auth.currentUser.displayName || 'Anonymous Seller', rating: 0 }, 
            dataAiHint: values.partName.toLowerCase().split(' ').slice(0,2).join(' ')
        });

        toast({
            title: t('toast.title'),
            description: t('toast.description'),
        });
        form.reset();
        setImageFiles([]);
        setImagePreviews([]);
        router.push('/');

    } catch (error) {
        console.error("Error adding document: ", error);
        toast({
            variant: "destructive",
            title: "Submission Error",
            description: "There was an error listing your part. Please try again.",
        });
    } finally {
        setIsSubmitting(false);
    }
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

              <FormField
                control={form.control}
                name="condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{tBrowser('conditionLabel')}</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <RadioGroupItem value="new" id="new" />
                          </FormControl>
                          <FormLabel htmlFor="new" className="font-normal">{tBrowser('conditionNew')}</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <RadioGroupItem value="used" id="used" />
                          </FormControl>
                          <FormLabel htmlFor="used" className="font-normal">{tBrowser('conditionUsed')}</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tBrowser('stateLabel')}</FormLabel>
                      <Select onValueChange={(value) => {
                        field.onChange(value);
                        setSelectedState(value);
                        form.setValue("city", "");
                      }} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder={t('selectPlaceholder')} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {algeria_states.map(state => <SelectItem key={state.id} value={state.name}>{state.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{tBrowser('cityLabel')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} disabled={!selectedState}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder={t('selectPlaceholder')} /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {citiesByState[selectedState]?.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}
                        </SelectContent>
                      </Select>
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
                          <SelectTrigger><SelectValue placeholder={tCat('selectPlaceholder')} /></SelectTrigger>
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
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleImageChange} accept="image/*" />
                            </label>
                            <p className="pl-1 rtl:pr-1">{t('dragAndDrop')}</p>
                        </div>
                        <p className="text-xs leading-5 text-muted-foreground">{t('fileTypes')}</p>
                    </div>
                 </div>
                 {imagePreviews.length > 0 && (
                   <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                     {imagePreviews.map((preview, index) => (
                       <div key={index} className="relative">
                         <img src={preview} alt={`preview ${index}`} className="w-full h-24 object-cover rounded-md" />
                         <Button type="button" size="icon" variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 rounded-full" onClick={() => removeImage(index)}>
                           <X className="h-4 w-4" />
                         </Button>
                       </div>
                     ))}
                   </div>
                 )}
               </div>

              <Button type="submit" size="lg" className="w-full font-bold" variant="accent" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : t('submitButton')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
