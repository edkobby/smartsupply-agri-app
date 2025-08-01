
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Please enter your full name." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function RegisterPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "Account Created",
            description: "This is a placeholder. Logic to handle registration would go here.",
        });
    }

    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold text-primary">Create Your SmartSupply Account</h1>
            <p className="text-muted-foreground mt-2 mb-6">Join the marketplace for fresh farm produce and trusted supplies.</p>
            
            <div className="space-y-3 mb-4">
                 <Button variant="outline" className="w-full h-12 border-gray-300 hover:bg-gray-100">
                     <Image src="https://smartsupplyagridemo.netlify.app/assets/images/icons/google.svg" alt="Google" width={24} height={24} className="mr-2"/>
                     Sign up with Google
                </Button>
                <Button variant="outline" className="w-full h-12 bg-[#1877F2] text-white hover:bg-[#1877F2]/90">
                     <Image src="https://smartsupplyagridemo.netlify.app/assets/images/icons/facebook.svg" alt="Facebook" width={24} height={24} className="mr-2"/>
                     Sign up with Facebook
                </Button>
            </div>

            <div className="flex items-center my-6">
                <Separator className="flex-1" />
                <span className="mx-4 text-xs font-semibold text-muted-foreground">OR</span>
                <Separator className="flex-1" />
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 text-left">
                     <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input placeholder="Full Name" {...field} className="h-12"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input placeholder="Email or Mobile Number" {...field} className="h-12"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input type="password" placeholder="Password" {...field} className="h-12"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Input type="password" placeholder="Confirm Password" {...field} className="h-12"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                
                    <Button type="submit" variant="accent" className="w-full h-12 text-base font-bold">Create Account</Button>
                
                </form>
            </Form>
            
            <p className="text-xs text-muted-foreground mt-4 text-center">
                By creating an account you agree to SmartSupply’s{" "}
                <Link href="/terms" className="font-semibold text-primary hover:underline">
                    Terms and Conditions
                </Link>
            </p>

             <p className="text-center text-sm text-muted-foreground mt-8">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                    Log In
                </Link>
            </p>
        </div>
    );
}

