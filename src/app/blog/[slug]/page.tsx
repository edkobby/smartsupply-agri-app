
"use client";

import { useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { blogPosts } from '@/lib/data';
import { BlogPostClient } from '@/components/blog/BlogPostClient';

// This is the main page component that Next.js will render.
// It safely extracts the 'slug' from the URL parameters on the server.
export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const { slug } = params;

    const post = useMemo(() => blogPosts.find(p => p.slug === slug), [slug]);

    if (!post) {
        notFound();
    }

    // We then pass the post data to a dedicated client component that handles all the client-side logic.
    // This separation is a robust way to prevent server/client rendering mismatches.
    return <BlogPostClient post={post} />;
}
