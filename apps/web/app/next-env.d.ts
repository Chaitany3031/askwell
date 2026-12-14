/// <reference types="next" />
/// <reference types="next/types/global" />
/// <reference types="next/image" />
/// <reference types="next/router" />

declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_SUPABASE_URL: string
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: string
    SUPABASE_SECRET_KEY: string
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: string
    CLERK_SECRET_KEY: string
    NEXT_PUBLIC_APP_URL: string
    NEXT_PUBLIC_POSTHOG_KEY: string
    NEXT_PUBLIC_POSTHOG_HOST: string
    VERCEL_AUTOMATION_BYPASS_SECRET: string
  }
}