-- 文章配图 bucket（公开读；写入只走服务端 service_role，不开放匿名上传）。
-- 在 Supabase → SQL Editor 执行一次，可重复执行。

insert into storage.buckets (id, name, public)
values ('article-images', 'article-images', true)
on conflict (id) do update set public = true;
