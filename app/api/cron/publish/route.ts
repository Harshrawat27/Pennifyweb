// Daily auto-publish for scheduled blog posts.
// Vercel Cron (see vercel.json) calls this once a day. It triggers a fresh
// deploy via a Vercel Deploy Hook, and posts whose `date` has arrived go live.
//
// Setup in Vercel → Project → Settings:
//   1. Git → Deploy Hooks → create one for the `main` branch, copy its URL.
//   2. Environment Variables → add DEPLOY_HOOK_URL = that URL
//      and CRON_SECRET = any long random string.
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  const hook = process.env.DEPLOY_HOOK_URL;
  if (!hook) {
    return Response.json({ ok: false, error: 'DEPLOY_HOOK_URL is not set' }, { status: 500 });
  }
  const res = await fetch(hook, { method: 'POST' });
  return Response.json({ ok: res.ok, status: res.status });
}
