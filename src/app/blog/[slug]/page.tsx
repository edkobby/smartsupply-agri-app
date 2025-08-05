
"use client";

import { useMemo, useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { BlogSidebar } from '@/components/blog/BlogSidebar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, Tag, ArrowLeft, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { BlogCard } from '@/components/blog/BlogCard';

const SocialShare = ({ postTitle }: { postTitle: string }) => {
    const [postUrl, setPostUrl] = useState('');

    useEffect(() => {
        // This ensures the code only runs on the client-side, after hydration.
        if (typeof window !== 'undefined') {
            setPostUrl(window.location.href);
        }
    }, []);

    if (!postUrl) {
        return null; // Don't render anything on the server or during the initial client render.
    }

    const encodedUrl = encodeURIComponent(postUrl);
    const encodedTitle = encodeURIComponent(postTitle);

    return (
        <div className="flex items-center gap-4">
            <span className="font-semibold text-muted-foreground">Share this post:</span>
            <div className="flex gap-2">
                <Button variant="outline" size="icon" asChild>
                    <Link href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" aria-label="Share on Facebook">
                        <Facebook className="h-4 w-4" />
                    </Link>
                </Button>
                <Button variant="outline" size="icon" asChild>
                     <Link href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" aria-label="Share on Twitter">
                        <Twitter className="h-4 w-4" />
                    </Link>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                     <Link href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`} target="_blank" aria-label="Share on LinkedIn">
                        <Linkedin className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </div>
    );
};

const PostContent = () => (
    <div className="prose prose-lg max-w-none dark:prose-invert">
        <p>
            In the heart of every thriving farm lies a simple yet profound truth: the quality of the soil dictates the quality of the harvest. For generations, farmers have understood that nurturing the earth is not just a practice, but a partnership. At SmartSupply, we believe in honoring this timeless wisdom while embracing modern innovations to help our farm partners achieve their best yields.
        </p>
        <p>
            Sustainable farming is more than just a buzzword; it's a commitment to a healthier future for our planet and our communities. It involves a holistic approach that considers the long-term vitality of the soil, the conservation of water, and the well-being of the local ecosystem. By minimizing the use of synthetic pesticides and fertilizers, our partners cultivate produce that is not only safer but also richer in nutrients and flavor.
        </p>
        <blockquote>
            "The ultimate goal of farming is not the growing of crops, but the cultivation and perfection of human beings." - Masanobu Fukuoka
        </blockquote>
        <p>
            One of the key practices we champion is crop rotation. This age-old technique involves planting different crops in the same area across a sequence of growing seasons. It helps to replenish soil nutrients, reduce soil erosion, and naturally control pests and diseases. For example, planting legumes like beans or peas can fix nitrogen in the soil, enriching it for subsequent crops like corn or tomatoes.
        </p>
        <p>
            Water conservation is another cornerstone of our philosophy. We encourage the use of efficient irrigation systems, such as drip irrigation, which deliver water directly to the plant's roots, minimizing waste through evaporation. This not only conserves a precious resource but also helps to prevent the growth of weeds and the spread of fungal diseases.
        </p>
        <p>
            By choosing products from SmartSupply, you are not just buying food; you are supporting a network of dedicated farmers who are stewards of the land. You are investing in a food system that is resilient, responsible, and dedicated to bringing you the very best that nature has to offer.
        </p>
    </div>
)

const RelatedPosts = ({ currentPostId }: { currentPostId: string }) => {
    const related = blogPosts.filter(p => p.id !== currentPostId).slice(0, 2);

    return (
        <div className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {related.map(post => <BlogCard key={post.id} post={post} />)}
            </div>
        </div>
    )
}

const PostHero = ({ post }: { post: any }) => (
    <div className="relative h-[50vh] flex items-center justify-center text-white overflow-hidden bg-primary/5">
        <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover brightness-50"
            data-ai-hint={post.dataAiHint}
            priority
        />
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
            <div className="mb-4">
                <Badge variant="secondary">{post.category}</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">{post.title}</h1>
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm mt-6">
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>By {post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                </div>
            </div>
        </div>
    </div>
);

// This is the client component that handles all the logic.
function BlogPostClient({ slug }: { slug: string }) {
    const post = useMemo(() => blogPosts.find(p => p.slug === slug), [slug]);

    if (!post) {
        notFound();
    }

    return (
        <div className="bg-background">
            <PostHero post={post} />
             <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <article className="lg:col-span-2">
                         <Card>
                            <CardContent className="p-8">
                                <PostContent />
                                <Separator className="my-8" />
                                <div className="flex justify-between items-center flex-wrap gap-4">
                                    <div className="flex items-center gap-2">
                                        <Tag className="h-4 w-4 text-muted-foreground"/>
                                        <span className="font-semibold text-muted-foreground">Tags:</span>
                                        <Badge variant="outline">{post.category}</Badge>
                                    </div>
                                    <SocialShare postTitle={post.title} />
                                </div>
                            </CardContent>
                         </Card>
                         
                         <RelatedPosts currentPostId={post.id} />

                    </article>
                    <aside className="lg:col-span-1">
                        <div className="sticky top-24">
                           <BlogSidebar />
                        </div>
                    </aside>
                </div>
                 <div className="text-center mt-16">
                    <Button variant="outline" asChild>
                        <Link href="/blog"><ArrowLeft className="mr-2 h-4 w-4" /> Back to All Posts</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

// This is the main page component that Next.js will render.
// It safely extracts the 'slug' from the URL parameters on the server.
export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const { slug } = params;

    // We then pass the slug to a dedicated client component that handles all the client-side logic.
    // This separation is a robust way to prevent server/client rendering mismatches.
    return <BlogPostClient slug={slug} />;
}
