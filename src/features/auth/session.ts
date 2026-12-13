import { createClient } from '@/lib/supabase/server';
import type { RoleCode } from '@/types/domain';

export interface ServerSessionContext {
  userId: string;
  email: string | null;
  roles: RoleCode[];
  isAdmin: boolean;
}

/**
 * Verifies the authenticated user on the server using `supabase.auth.getUser()`
 * and queries `user_roles` + `roles` (never trusting client claims or `user_metadata`).
 */
export async function getServerSessionContext(): Promise<ServerSessionContext | null> {
  const supabase = await createClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const { data: roleRows } = await supabase
    .from('user_roles')
    .select('roles(code)')
    .eq('user_id', user.id);

  const roles: RoleCode[] = [];
  if (Array.isArray(roleRows)) {
    for (const row of roleRows) {
      const r = Array.isArray(row.roles) ? row.roles[0] : row.roles;
      const code = r?.code as RoleCode | undefined;
      if (code === 'customer' || code === 'store_admin' || code === 'super_admin') {
        roles.push(code);
      }
    }
  }

  const isAdmin = roles.includes('store_admin') || roles.includes('super_admin');

  return {
    userId: user.id,
    email: user.email ?? null,
    roles,
    isAdmin,
  };
}
