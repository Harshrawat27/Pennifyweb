import BlogPostView from '@/components/blog/BlogPostView';
import { blogPostMetadata, blogPostStaticParams, loadBlogPost } from '@/lib/blog-seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPostStaticParams('en');
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return blogPostMetadata('en', slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <BlogPostView post={loadBlogPost('en', slug)} />;
}
