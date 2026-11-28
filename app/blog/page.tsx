import BlogIndex from '@/components/blog/BlogIndex';
import { blogIndexMetadata } from '@/lib/blog-seo';

// Built at deploy time from /content/blog, so it never depends on runtime file access.
export const dynamic = 'force-static';

export const metadata = blogIndexMetadata('en');

export default function Page() {
  return <BlogIndex lang='en' />;
}
