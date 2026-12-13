import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getServerSessionContext } from '@/features/auth/session';
import { getPublishedCategories, getPublishedProducts } from '@/repositories/catalog-repository';

export default async function AdminDashboardPage() {
  const session = await getServerSessionContext();

  if (!session) {
    redirect('/admin/login?next=/admin');
  }

  if (!session.isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="border border-border-warm bg-white p-8">
          <h1 className="font-display text-2xl font-semibold text-cocoa">Access Restricted</h1>
          <p className="mt-3 text-sm text-cocoa-muted">
            Your account ({session.email}) does not have administrator privileges.
          </p>
          <Link
            href="/mr"
            className="mt-6 inline-flex bg-cocoa px-5 py-2.5 text-xs font-semibold text-ivory"
          >
            Return to Storefront
          </Link>
        </div>
      </div>
    );
  }

  const [categoriesRes, productsRes] = await Promise.all([
    getPublishedCategories('en'),
    getPublishedProducts('en'),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border-warm pb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
            The Bahar Foods • Admin Portal
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-cocoa">
            Phase 01 Dashboard Foundation
          </h1>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-cocoa-muted">{session.email}</span>
          <Link
            href="/mr"
            className="border border-cocoa px-3.5 py-2 font-semibold text-cocoa hover:bg-cocoa hover:text-ivory"
          >
            View Storefront
          </Link>
        </div>
      </header>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="border border-border-warm bg-white p-6">
          <p className="text-xs font-semibold text-cocoa-muted uppercase">Published Categories</p>
          <p className="mt-2 text-3xl font-bold text-cocoa">{categoriesRes.data.length}</p>
          <p className="mt-1 text-xs text-olive">Source: {categoriesRes.source}</p>
        </div>
        <div className="border border-border-warm bg-white p-6">
          <p className="text-xs font-semibold text-cocoa-muted uppercase">Published Products</p>
          <p className="mt-2 text-3xl font-bold text-cocoa">{productsRes.data.length}</p>
          <p className="mt-1 text-xs text-olive">Source: {productsRes.source}</p>
        </div>
        <div className="border border-border-warm bg-white p-6">
          <p className="text-xs font-semibold text-cocoa-muted uppercase">Media Storage</p>
          <p className="mt-2 text-lg font-bold text-cocoa">Supabase Storage</p>
          <p className="mt-1 text-xs text-cocoa-muted">Bucket: product-media (WebP optimized)</p>
        </div>
      </div>

      <section className="mt-10 border border-border-warm bg-white p-6">
        <h2 className="font-display text-xl font-semibold text-cocoa">
          Planned Admin Modules (Phases 03–06)
        </h2>
        <p className="mt-2 text-sm text-cocoa-muted">
          Phase 01 establishes the protected admin route, server-side role verification, and
          Supabase schema. Full CRUD modules for Products, Media Library, Inventory, Orders,
          Manual Postal Shipping, and CMS Banners will be built in Phases 03–06.
        </p>
      </section>
    </div>
  );
}
