
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Image from "next/image";

const storeProfileSchema = z.object({
  storeName: z.string().min(3, "Store name must be at least 3 characters."),
  storeDescription: z.string().max(160, "Description must not be longer than 160 characters.").optional(),
});

const businessInfoSchema = z.object({
    businessName: z.string().min(2, "Business name is required."),
    address: z.string().min(5, "Address is required."),
    phone: z.string().min(10, "A valid phone number is required."),
})

const notificationsSchema = z.object({
    newOrders: z.boolean().default(true),
    lowStock: z.boolean().default(true),
    promotions: z.boolean().default(false),
});


export default function FarmerSettingsPage() {
    const { toast } = useToast();
    
    // This would come from farmer's data
    const currentStore = { 
        storeName: "Green Valley Organics",
        storeDescription: "Your source for the freshest organic produce, grown with love and sustainable practices.",
        logo: 'https://smartsupplyagridemo.netlify.app/assets/images/brands/farm-1.svg',
        businessName: "Green Valley Organics Ltd.",
        address: "123 Organic Lane, Greenwood, AG 54321",
        phone: "(123) 555-0101"
    };

    const profileForm = useForm<z.infer<typeof storeProfileSchema>>({
        resolver: zodResolver(storeProfileSchema),
        defaultValues: {
            storeName: currentStore.storeName,
            storeDescription: currentStore.storeDescription,
        },
    });

    const businessForm = useForm<z.infer<typeof businessInfoSchema>>({
        resolver: zodResolver(businessInfoSchema),
        defaultValues: {
            businessName: currentStore.businessName,
            address: currentStore.address,
            phone: currentStore.phone,
        },
    });

    const notificationsForm = useForm<z.infer<typeof notificationsSchema>>({
        resolver: zodResolver(notificationsSchema),
        defaultValues: {
            newOrders: true,
            lowStock: true,
            promotions: false,
        },
    });

    function onProfileSubmit(values: z.infer<typeof storeProfileSchema>) {
        console.log("Profile updated:", values);
        toast({ title: "Store Profile Updated", description: "Your public store information has been saved." });
    }

     function onBusinessSubmit(values: z.infer<typeof businessInfoSchema>) {
        console.log("Business info updated:", values);
        toast({ title: "Business Information Saved", description: "Your business details have been updated." });
    }

    function onNotificationsSubmit(values: z.infer<typeof notificationsSchema>) {
        console.log("Notifications updated:", values);
        toast({ title: "Notification Settings Saved", description: "Your preferences have been updated." });
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-primary">Store Settings</h1>
                <p className="text-muted-foreground">Manage your store's appearance and operational settings.</p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Store Profile</CardTitle>
                    <CardDescription>This is how your store will appear to customers on SmartSupply.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...profileForm}>
                        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-8">
                            <div className="flex items-center gap-6">
                                <Image src={currentStore.logo} alt="Store Logo" width={96} height={96} data-ai-hint="farm logo" />
                                <div className="space-y-2">
                                    <Button>Upload New Logo</Button>
                                    <p className="text-xs text-muted-foreground">PNG, JPG, or SVG. 800x800px recommended.</p>
                                </div>
                            </div>
                            <FormField
                                control={profileForm.control}
                                name="storeName"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Store Name</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={profileForm.control}
                                name="storeDescription"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Store Description</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} placeholder="Tell customers about your farm..."/>
                                    </FormControl>
                                     <FormDescription>A short and sweet description of your farm and what you sell.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <div className="flex justify-end">
                                <Button type="submit" variant="accent">Save Profile</Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Business Information</CardTitle>
                    <CardDescription>Manage your legal business details for records and payments.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Form {...businessForm}>
                        <form onSubmit={businessForm.handleSubmit(onBusinessSubmit)} className="space-y-6">
                             <FormField
                                control={businessForm.control}
                                name="businessName"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Legal Business Name</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={businessForm.control}
                                name="address"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Business Address</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={businessForm.control}
                                name="phone"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Business Phone</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <div className="flex justify-end">
                                <Button type="submit" variant="accent">Save Business Info</Button>
                            </div>
                        </form>
                     </Form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>How you'd like to be notified about store activity.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Form {...notificationsForm}>
                        <form onSubmit={notificationsForm.handleSubmit(onNotificationsSubmit)} className="space-y-4">
                             <FormField
                                control={notificationsForm.control}
                                name="newOrders"
                                render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <FormLabel className="text-base">New Orders</FormLabel>
                                        <FormDescription>Get an email and push notification for every new order.</FormDescription>
                                    </div>
                                    <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={notificationsForm.control}
                                name="lowStock"
                                render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <FormLabel className="text-base">Low Stock Alerts</FormLabel>
                                        <FormDescription>Notify me when a product's stock falls below 5 units.</FormDescription>
                                    </div>
                                    <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={notificationsForm.control}
                                name="promotions"
                                render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <FormLabel className="text-base">SmartSupply Promotions</FormLabel>
                                        <FormDescription>Receive updates about platform-wide sales and promotions.</FormDescription>
                                    </div>
                                    <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                </FormItem>
                                )}
                            />
                            <div className="flex justify-end pt-4">
                                <Button type="submit" variant="accent">Save Notifications</Button>
                            </div>
                        </form>
                     </Form>
                </CardContent>
            </Card>

            <Card className="border-destructive">
                <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div>
                            <h4 className="font-semibold">Deactivate Store</h4>
                            <p className="text-sm text-muted-foreground">Temporarily hide your store and all its products from the marketplace.</p>
                        </div>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive">Deactivate Store</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure you want to deactivate your store?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Your store will be hidden from customers, but your data will not be deleted. You can reactivate it at any time.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => toast({ title: "Store Deactivated", variant: "destructive" })}>
                                    Continue
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
