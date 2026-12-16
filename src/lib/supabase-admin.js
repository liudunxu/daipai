import { createClient } from '@supabase/supabase-js'

/**
 * Service-role 客户端（绕过 RLS）：仅服务端用于订阅者管理、API 调用日志。
 * subscribers 表对 anon 只开放 INSERT（保护邮箱隐私），读/删必须走这里；
 * api_call_logs 启用 RLS 且无公开 policy，读写只走这里。
 * 切勿在客户端组件 import。未配置 SUPABASE_SERVICE_ROLE_KEY 时返回 null，调用方自行跳过。
 */
export function getAdminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!key || !url) return null
  return createClient(url, key, {
    global: {
      fetch: (u, o) => fetch(u, { ...o, cache: 'no-store' }),
    },
  })
}
