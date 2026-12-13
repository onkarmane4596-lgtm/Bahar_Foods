'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/client';
import { signInSchema } from '@/lib/validation/schemas';

type SignInValues = z.infer<typeof signInSchema>;

export function AdminLoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
  });

  async function onSubmit(values: SignInValues) {
    setServerError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) {
        setServerError(error.message);
        return;
      }

      router.push(nextPath.startsWith('/admin') ? nextPath : '/admin');
      router.refresh();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Unable to sign in right now.');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
      {serverError ? (
        <div
          role="alert"
          className="border border-terracotta bg-terracotta/10 px-4 py-3 text-xs font-medium text-terracotta-dark"
        >
          {serverError}
        </div>
      ) : null}

      <div>
        <label htmlFor="email" className="block text-xs font-semibold text-cocoa uppercase">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register('email')}
          className="mt-1.5 w-full border border-border-warm bg-white px-3.5 py-2.5 text-sm text-cocoa"
        />
        {errors.email ? (
          <p className="mt-1 text-xs text-terracotta">{errors.email.message}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="password" className="block text-xs font-semibold text-cocoa uppercase">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register('password')}
          className="mt-1.5 w-full border border-border-warm bg-white px-3.5 py-2.5 text-sm text-cocoa"
        />
        {errors.password ? (
          <p className="mt-1 text-xs text-terracotta">{errors.password.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-11 w-full bg-cocoa px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta disabled:opacity-60"
      >
        {isSubmitting ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}
