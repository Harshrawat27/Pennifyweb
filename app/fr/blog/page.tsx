import BlogIndex from '@/components/blog/BlogIndex';
import { blogIndexMetadata } from '@/lib/blog-seo';

export const metadata = blogIndexMetadata('fr');

export default function Page() {
  return <BlogIndex lang='fr' />;
}
