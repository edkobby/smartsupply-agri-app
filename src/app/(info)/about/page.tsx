
"use client"

import Image from "next/image";

const AboutHero = () => (
    <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        >
            {/* 
              NOTE: This is a placeholder video. 
              Replace with your own video file for the best performance and branding.
              For example: <source src="/videos/your-farm-video.mp4" type="video/mp4" />
            */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-a-tractor-plowing-a-field-444-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="relative z-20 text-center px-4">
             <h1 className="text-4xl md:text-6xl font-bold">We believe we can all make a difference.</h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
                Together, we can create positive change by making mindful choices and taking actions that benefit our communities and the world around us. Every effort counts, and your contribution matters.
            </p>
        </div>
    </section>
);

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <article className="space-y-8 py-16">
        <h2 className="text-3xl font-bold text-primary">Our Story</h2>
        <p className="text-lg text-muted-foreground">
          Founded in 2023, SmartSupply Agri started as a small project to help local farmers reach a wider audience. We saw the challenges they faced in competing with large-scale agriculture and the desire from consumers for more transparent, locally-sourced food. We decided to bridge that gap with technology.
        </p>
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                 <p className="text-muted-foreground">
                    What began as a simple online marketplace has grown into a thriving ecosystem. We empower farmers with tools to manage their business, and we provide customers with a convenient way to access incredible, farm-fresh products. Our commitment is to foster a direct link from the harvest to your home, ensuring freshness, quality, and sustainability are at the heart of every order.
                </p>
            </div>
            <Image 
                src="https://images.unsplash.com/photo-1567357504381-83188a1b5d1e?q=80&w=2940&auto=format&fit=crop" 
                alt="Team of farmers" 
                width={600} 
                height={400} 
                className="rounded-lg shadow-lg"
                data-ai-hint="farmers field"
            />
        </div>
        
        <div className="pt-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-secondary mb-2">Sustainability</h3>
                    <p className="text-muted-foreground">We champion farming practices that are good for the land, the animals, and the community.</p>
                </div>
                <div className="p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-secondary mb-2">Transparency</h3>
                    <p className="text-muted-foreground">We believe you should know where your food comes from. We provide detailed information about our farm partners.</p>
                </div>
                 <div className="p-6 border rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-secondary mb-2">Quality</h3>
                    <p className="text-muted-foreground">From seed to doorstep, we are obsessed with quality, ensuring every product meets our high standards.</p>
                </div>
            </div>
        </div>
      </article>
    </>
  )
}
