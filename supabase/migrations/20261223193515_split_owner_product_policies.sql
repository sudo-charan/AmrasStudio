-- Preserve public catalog reads and owner-only product changes without redundant SELECT checks.
drop policy "owner product writes" on public.products;
create policy "owner product insert" on public.products for insert to authenticated
  with check (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "owner product update" on public.products for update to authenticated
  using (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true')
  with check (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "owner product delete" on public.products for delete to authenticated
  using (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
