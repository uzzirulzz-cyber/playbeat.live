export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const hostname = url.hostname;

    // 1. Route based on the subdomain
    if (hostname === 'manage.playbeat.digital') {
      return handleManageApp(request, env, ctx);
    }

    if (hostname === 'setup.playbeat.digital') {
      return handleSetupApp(request, env, ctx);
    }

    // Fallback for the root domain or unknown subdomains
    return new Response('Welcome to Playbeat. Please use manage.playbeat.digital or setup.playbeat.digital.', {
      status: 200,
      headers: { 'content-type': 'text/plain' },
    });
  },
};

async function handleManageApp(request: Request, env: Env, ctx: ExecutionContext) {
  // Logic for the Management Dashboard (e.g., serve Next.js/Angular build assets)
  // If using OpenNext or a static asset handler, invoke it here.
  return new Response('Loading Manage Dashboard...');
}

async function handleSetupApp(request: Request, env: Env, ctx: ExecutionContext) {
  // Logic for the Setup/Onboarding flow
  return new Response('Loading Setup Wizard...');
}
