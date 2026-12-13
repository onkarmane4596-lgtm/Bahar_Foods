import Link from 'next/link';
import { AdminLoginForm } from '@/components/admin/login-form';

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="flex min-h-dvh items-center justify-center bg-ivory-warm/50 px-4 py-12">
      <div className="w-full max-w-md border border-border-warm bg-white p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
          The Bahar Foods
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-cocoa">Admin Sign In</h1>
        <p className="mt-2 text-xs text-cocoa-muted">
          Authorized store administrators only. Customer accounts cannot access the admin portal.
        </p>

        <AdminLoginForm nextPath={next || '/admin'} />

        <div className="mt-6 border-t border-border-warm pt-4 text-center">
          <Link href="/mr" className="text-xs font-medium text-cocoa-muted hover:text-terracotta">
            ← Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
