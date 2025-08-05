
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Mail, Copy, Calendar, User, Tag, ArrowLeft } from 'lucide-react';
import type { BlogPost } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { BlogSidebar } from './BlogSidebar';
import { BlogCard } from './BlogCard';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { NewsletterSection } from '../home/NewsletterSection';

interface BlogPostPageProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

const SocialShare = ({ post }: { post: BlogPost }) => {
  const [currentUrl, setCurrentUrl] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  if (!currentUrl) return null;

  const shareActions = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(post.title)}`,
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(currentUrl)}`,
    },
    {
      name: 'Email',
      icon: Mail,
      href: `mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(currentUrl)}`,
    },
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentUrl);
    toast({ title: 'Link Copied!', description: 'URL has been copied to your clipboard.' });
  };

  return (
    <div className="flex items-center gap-2">
      <span className="font-semibold text-muted-foreground mr-2">Share:</span>
      {shareActions.map((action) => (
        <Button key={action.name} variant="outline" size="icon" asChild>
          <a href={action.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${action.name}`}>
            <action.icon className="h-4 w-4" />
          </a>
        </Button>
      ))}
      <Button variant="outline" size="icon" onClick={copyToClipboard} aria-label="Copy link">
        <Copy className="h-4 w-4" />
      </Button>
    </div>
  );
};

const AuthorBio = ({ authorName }: { authorName: string }) => (
    <div className="mt-12 p-6 bg-background rounded-xl border">
        <div className="flex items-center">
            <Avatar className="h-16 w-16">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${authorName}`} alt={authorName} data-ai-hint="person portrait" />
                <AvatarFallback>{authorName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="ml-4">
                <p className="text-sm text-muted-foreground">Written by</p>
                <h4 className="text-lg font-bold text-primary">{authorName}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                    An expert in sustainable farming and nutrition, passionate about connecting people with wholesome food.
                </p>
            </div>
        </div>
    </div>
);


export default function BlogPostPage({ post, relatedPosts }: BlogPostPageProps) {
  const postTags = ['Farming', 'Nutrition', 'Organic']; // Placeholder tags

  return (
    <div className="bg-background">
        <div className="relative h-[400px] md:h-[500px] flex items-center justify-center text-white overflow-hidden">
            <div className="absolute inset-0 z-0">
                 <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover brightness-50"
                    priority
                    data-ai-hint={post.dataAiHint}
                />
            </div>
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <div className="relative z-20 text-center px-4 animate-fade-in-up max-w-4xl mx-auto">
                 <Badge variant="secondary" className="mb-4 text-base">{post.category}</Badge>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{post.title}</h1>
                <div className="flex items-center justify-center gap-6 mt-6 text-lg text-white/90">
                    <div className='flex items-center gap-2'>
                        <User className="h-5 w-5" />
                        <span>{post.author}</span>
                    </div>
                     <div className='flex items-center gap-2'>
                        <Calendar className="h-5 w-5" />
                        <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                    </div>
                </div>
            </div>
        </div>

        <div className="container mx-auto px-4 py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/blog">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Blog
                    </Link>
                </Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                <div className="lg:col-span-2 xl:col-span-3">
                    <article className="prose prose-lg max-w-none">
                        <p>
                            This is a placeholder for the full blog post content. In a real application, this would be populated with the actual article body, which could be fetched from a CMS and rendered from Markdown or HTML.
                        </p>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.
                        </p>
                        <blockquote>
                            "The best time to plant a tree was 20 years ago. The second best time is now." - Chinese Proverb
                        </blockquote>
                        <p>
                            Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh.
                        </p>
                    </article>

                    <Separator className="my-12" />
                    
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 rounded-xl bg-primary/5 border">
                        <div className="flex items-center gap-2">
                             <Tag className="h-5 w-5 text-muted-foreground" />
                             <span className="font-semibold text-muted-foreground">Tags:</span>
                             {postTags.map(tag => (
                                 <Badge key={tag} variant="outline" asChild>
                                     <Link href={`/blog?tag=${tag.toLowerCase()}`}>{tag}</Link>
                                </Badge>
                             ))}
                        </div>
                        <SocialShare post={post} />
                    </div>

                    <AuthorBio authorName={post.author} />

                    {relatedPosts && relatedPosts.length > 0 && (
                        <div className="mt-16">
                            <h2 className="text-3xl font-bold text-primary mb-6">You Might Also Like</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {relatedPosts.map(relatedPost => (
                                    <BlogCard key={relatedPost.id} post={relatedPost} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="lg:col-span-1 xl:col-span-1">
                    <BlogSidebar />
                </div>
            </div>
        </div>
    </div>
  );
}
