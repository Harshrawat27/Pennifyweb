import BlogIndex from '@/components/blog/BlogIndex';
import { blogIndexMetadata } from '@/lib/blog-seo';

export const metadata = blogIndexMetadata('ja');

export default function Page() {
  return <BlogIndex lang='ja' />;
}
