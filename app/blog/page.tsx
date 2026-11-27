import BlogIndex from '@/components/blog/BlogIndex';
import { blogIndexMetadata } from '@/lib/blog-seo';

export const metadata = blogIndexMetadata('en');

export default function Page() {
  return <BlogIndex lang='en' />;
}
