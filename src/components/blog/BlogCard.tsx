
import Link from 'next/link';
import Image from 'next/image';
import type { BlogPost } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Badge } from '../ui/badge';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="group overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col rounded-lg">
      <div className="relative overflow-hidden">
        <Link href={`/blog/${post.slug}`} className="block">
          <Image
            src={post.image}
            alt={post.title}
            width={500}
            height={300}
            className="object-cover w-full h-56 transform transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={post.dataAiHint}
          />
        </Link>
         <div className="absolute top-3 left-3">
            <Badge variant="secondary">{post.category}</Badge>
        </div>
      </div>
      <CardContent className="p-6 flex-grow flex flex-col">
        <div className="flex items-center text-sm text-muted-foreground mb-3 space-x-4">
            <div className='flex items-center gap-2'>
                <User className="h-4 w-4" />
                <span>{post.author}</span>
            </div>
             <div className='flex items-center gap-2'>
                <Calendar className="h-4 w-4" />
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
            </div>
        </div>
        <Link href={`/blog/${post.slug}`} className="block flex-grow">
            <h3 className="font-bold text-xl leading-tight text-primary group-hover:text-secondary">{post.title}</h3>
            <p className="text-muted-foreground mt-2 text-base">{post.excerpt}</p>
        </Link>
        <div className="mt-4">
            <Button variant="link" asChild className="px-0 text-primary font-semibold">
                <Link href={`/blog/${post.slug}`}>Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
