
"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/blog/PageHeader';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogSidebar } from '@/components/blog/BlogSidebar';
import { blogPosts } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function BlogPage() {
  const [visiblePosts, setVisiblePosts] = useState(6);

  const handleLoadMore = () => {
    setVisiblePosts(prev => prev + 6);
  };

  return (
    <div className="bg-background">
      <PageHeader
        title="Our Blog"
        breadcrumb={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog' },
        ]}
      />
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.slice(0, visiblePosts).map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            {visiblePosts < blogPosts.length && (
              <div className="text-center mt-12">
                <Button onClick={handleLoadMore} size="lg">
                  Load More Posts
                </Button>
              </div>
            )}
          </div>
          <div className="lg:col-span-1">
            <BlogSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
