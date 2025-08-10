
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/data';
import BlogPostPage from '@/components/blog/BlogPostPage';
import { PageHeader } from '@/components/blog/PageHeader';

export default function SingleBlogPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 2);

  return (
    <>
      <BlogPostPage post={post} relatedPosts={relatedPosts} />
    </>
  );
}
