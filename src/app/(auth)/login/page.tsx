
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
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export default function LoginPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "Continue Clicked",
            description: "This is a placeholder. Logic to handle next step would go here.",
        });
    }

    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold text-primary">Welcome to SmartSupply</h1>
            <p className="text-muted-foreground mt-2 mb-6">Type your e-mail or phone number to log in or create an account.</p>
            
            <div className="space-y-3 mb-4">
                 <Button variant="outline" className="w-full h-12 border-gray-300 hover:bg-gray-100">
                     <Image src="https://smartsupplyagridemo.netlify.app/assets/images/icons/google.svg" alt="Google" width={24} height={24} className="mr-2"/>
                     Login with Google
                </Button>
                <Button variant="outline" className="w-full h-12 bg-[#1877F2] text-white hover:bg-[#1877F2]/90">
                     <Image src="https://smartsupplyagridemo.netlify.app/assets/images/icons/facebook.svg" alt="Facebook" width={24} height={24} className="mr-2"/>
                     Log in with Facebook
                </Button>
            </div>

            <div className="flex items-center my-6">
                <Separator className="flex-grow" />
                <span className="mx-4 text-xs font-semibold text-muted-foreground">OR</span>
                <Separator className="flex-grow" />
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormControl>
                            <Input placeholder="Email or Mobile Number*" {...field} className="h-12 text-center"/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                
                    <Button type="submit" variant="accent" className="w-full h-12 text-base font-bold">Continue</Button>
                
                </form>
            </Form>
            
            <p className="text-xs text-muted-foreground mt-4">
                By continuing you agree to SmartSupply’s{" "}
                <Link href="/terms" className="font-semibold text-primary hover:underline">
                    Terms and Conditions
                </Link>
            </p>

             <p className="text-center text-sm text-muted-foreground mt-8">
                For further support, you may visit the{" "}
                <Link href="/contact" className="font-semibold text-primary hover:underline">
                    Help Center
                </Link>
                 {" "}or contact our customer service team.
            </p>
        </div>
    );
}

