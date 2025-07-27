import Image from "next/image";

export default function AboutPage() {
  return (
    <article className="space-y-8">
      <h1>About SmartSupply Agri</h1>
      <p className="text-xl leading-relaxed text-muted-foreground">
        We are passionate about connecting communities with the freshest, highest-quality produce from local farms. Our mission is to build a sustainable food system that benefits both consumers and producers.
      </p>
      <Image 
        src="https://images.unsplash.com/photo-1567357504381-83188a1b5d1e?q=80&w=2940&auto=format&fit=crop" 
        alt="Team of farmers" 
        width={800} 
        height={400} 
        className="rounded-lg"
        data-ai-hint="farmers field"
      />
      <h2>Our Story</h2>
      <p>
        Founded in 2023, SmartSupply Agri started as a small project to help local farmers reach a wider audience. We saw the challenges they faced in competing with large-scale agriculture and the desire from consumers for more transparent, locally-sourced food. We decided to bridge that gap with technology.
      </p>
      <p>
        What began as a simple online marketplace has grown into a thriving ecosystem. We empower farmers with tools to manage their business, and we provide customers with a convenient way to access incredible, farm-fresh products.
      </p>
      <h2>Our Values</h2>
      <ul>
        <li><strong>Sustainability:</strong> We champion farming practices that are good for the land, the animals, and the community.</li>
        <li><strong>Transparency:</strong> We believe you should know where your food comes from. We provide detailed information about our farm partners and their methods.</li>
        <li><strong>Community:</strong> We are building more than just a marketplace; we're fostering a community that values local food and supports local economies.</li>
        <li><strong>Quality:</strong> From seed to doorstep, we are obsessed with quality. We work tirelessly to ensure every product meets our high standards.</li>
      </ul>
    </article>
  )
}
