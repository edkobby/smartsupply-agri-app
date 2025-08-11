
"use client"

export const AboutHero = () => (
    <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        >
            {/* You can replace this with your own video file */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-a-tractor-plowing-a-field-444-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[--primary] via-transparent to-transparent opacity-70 z-10"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div className="relative z-20 text-center px-4 animate-fade-in-up">
            <span className="text-sm font-bold tracking-widest uppercase text-accent">
                SMARTSUPPLY COMPANY
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mt-4">We believe we can all make a difference.</h1>
            <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
                Together, we can create positive change by making mindful choices and taking actions that benefit our communities and the world around us. Every effort counts, and your contribution matters.
            </p>
        </div>
    </section>
);
