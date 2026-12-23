-- Amra's Studio: shared catalog, private inquiries, owner-only administration.
-- Run once on a dedicated project. No owner credentials are seeded.
create schema if not exists studio_private;
revoke all on schema studio_private from public, anon, authenticated;

create table public.products (
  id text primary key check (char_length(id) between 1 and 100),
  title text not null check (char_length(title) between 1 and 150),
  "desc" text not null default '' check (char_length("desc") <= 3000),
  category text not null check (category in ('bouquets','single','basket','lamp','custom','plushies','accessories','addon')),
  "basePrice" numeric(12,2) not null check ("basePrice" >= 0 and "basePrice" <= 1000000),
  image text not null check (char_length(image) <= 2048 and (image ~ '^https://' or image ~ '^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|avif)$')),
  "inStock" boolean not null default true,
  "turnaroundDays" integer not null default 1 check ("turnaroundDays" between 1 and 365),
  flowers text[] default '{}', colors text[] default '{}',
  popularity integer check (popularity between 1 and 5),
  created timestamptz not null default now()
);
create table public.store_settings (
  id integer primary key check (id = 1),
  "whatsappNumber" text not null check ("whatsappNumber" ~ '^\+?[0-9 ()-]{10,20}$'),
  email text not null check (char_length(email) <= 254),
  address text not null check (char_length(address) <= 500),
  "targetAudience" text not null default '',
  instagram text not null default '', youtube text not null default ''
);
create table public.inquiries (
  id uuid primary key,
  "timestamp" timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 2 and 100),
  phone text not null check (phone ~ '^91[6-9][0-9]{9}$'),
  email text not null default '' check (char_length(email) <= 254 and (email = '' or email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$')),
  silhouette text not null check (char_length(silhouette) between 1 and 150),
  flowers text[] not null default '{}' check (cardinality(flowers) <= 30),
  "colorTheme" text not null default '' check (char_length("colorTheme") <= 300),
  "wrapType" text not null default '' check (char_length("wrapType") <= 150),
  lights boolean not null default false, pearls boolean not null default false, plushie boolean not null default false,
  "customNote" text not null default '' check (char_length("customNote") <= 500),
  message text not null default '' check (char_length(message) <= 3000),
  "inspirationUrl" text check (char_length("inspirationUrl") <= 450000 and "inspirationUrl" ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$'),
  quantity integer check (quantity between 1 and 99),
  "productId" text,
  items jsonb check (items is null or (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 30)),
  "shippingAddress" text not null check (char_length(btrim("shippingAddress")) between 8 and 500),
  pincode text not null check (pincode ~ '^[1-9][0-9]{5}$'),
  "estimatedTotal" numeric(14,2) not null,
  budget text not null default '',
  status text not null default 'Pending' check (status in ('Pending','In Progress','Shipped','Delivered','Cancelled'))
);
create index inquiries_timestamp_idx on public.inquiries ("timestamp" desc);
create index inquiries_phone_timestamp_idx on public.inquiries (phone, "timestamp" desc);

alter table public.products enable row level security;
alter table public.store_settings enable row level security;
alter table public.inquiries enable row level security;
revoke all on public.products, public.store_settings, public.inquiries from public, anon, authenticated;
grant select on public.products, public.store_settings to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant update on public.store_settings to authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select on public.inquiries to authenticated;
grant update(status) on public.inquiries to authenticated;
create policy "catalog read" on public.products for select to anon, authenticated using (true);
create policy "settings read" on public.store_settings for select to anon, authenticated using (true);
create policy "owner product writes" on public.products for all to authenticated using (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true') with check (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "owner settings update" on public.store_settings for update to authenticated using (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true') with check (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "guest inquiry submission" on public.inquiries for insert to anon, authenticated with check (status = 'Pending');
create policy "owner inquiry read" on public.inquiries for select to authenticated using (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "owner inquiry status" on public.inquiries for update to authenticated using (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true') with check (((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');

-- A narrow, non-exposed INSERT trigger derives the actual estimate and limits repeat requests.
-- Intentionally allows guest orders, but exposes no inquiry data to the submitting role.
create function studio_private.validate_inquiry() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  line jsonb; product public.products%rowtype; subtotal numeric := 0; qty integer;
  snapshot jsonb := '[]'::jsonb; addon_id text; number_only text;
begin
  number_only := regexp_replace(new.phone, '[^0-9]', '', 'g');
  if length(number_only) = 10 then number_only := '91' || number_only; end if;
  if number_only !~ '^91[6-9][0-9]{9}$' then raise exception 'Enter a valid Indian mobile number'; end if;
  new.phone := number_only;
  new.name := btrim(new.name); new."shippingAddress" := btrim(new."shippingAddress");
  new."timestamp" := now(); new.status := 'Pending';
  perform pg_advisory_xact_lock(hashtextextended(new.phone, 0));
  if (select count(*) from public.inquiries i where i.phone = new.phone and i."timestamp" > now() - interval '10 minutes') >= 3 then raise exception 'Too many recent requests. Please wait before trying again.'; end if;
  if new.items is not null then
    if jsonb_typeof(new.items) <> 'array' or jsonb_array_length(new.items) not between 1 and 30 then raise exception 'Invalid cart'; end if;
    if new."productId" is not null or new.lights or new.pearls or new.plushie then raise exception 'Invalid cart selection'; end if;
    for line in select value from jsonb_array_elements(new.items) loop
      if coalesce(line->>'quantity','') !~ '^[1-9][0-9]?$' then raise exception 'Invalid quantity'; end if;
      qty := (line->>'quantity')::integer;
      select * into product from public.products where id = line->>'productId' and "inStock";
      if not found then raise exception 'A product is no longer available. Refresh the catalog.'; end if;
      if exists (select 1 from jsonb_array_elements(snapshot) p where p->>'productId' = product.id) then raise exception 'Duplicate cart item'; end if;
      subtotal := subtotal + product."basePrice" * qty;
      snapshot := snapshot || jsonb_build_array(jsonb_build_object('productId',product.id,'title',product.title,'quantity',qty,'unitPrice',product."basePrice"));
    end loop;
    new.items := snapshot; new.silhouette := 'Store Collection Order';
  else
    if new.quantity is null or new.quantity not between 1 and 99 then raise exception 'Invalid bouquet quantity'; end if;
    select * into product from public.products where id = new."productId" and "inStock" and category not in ('addon','accessories','plushies');
    if not found then raise exception 'This bouquet is no longer available. Refresh the catalog.'; end if;
    new.silhouette := product.title;
    subtotal := product."basePrice";
    foreach addon_id in array array[case when new.lights then 'fairy-lights' end,case when new.pearls then 'pearl-accents' end,case when new.plushie then 'plushies' end] loop
      if addon_id is not null then
        select * into product from public.products where id = addon_id and "inStock";
        if not found then raise exception 'An add-on is no longer available. Refresh the catalog.'; end if;
        subtotal := subtotal + product."basePrice";
      end if;
    end loop;
    subtotal := subtotal * new.quantity;
  end if;
  if new."estimatedTotal" is distinct from subtotal then raise exception 'Prices changed. Refresh the catalog and check your estimate.'; end if;
  new.budget := subtotal::text;
  return new;
end; $$;
revoke all on function studio_private.validate_inquiry() from public, anon, authenticated;
create trigger validate_studio_inquiry before insert on public.inquiries for each row execute function studio_private.validate_inquiry();

-- Public product images; only a real studio owner can upload and manage them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('catalog-images','catalog-images',true,3000000,array['image/jpeg','image/webp','image/png']);
create policy "owner product media read" on storage.objects for select to authenticated using (bucket_id = 'catalog-images' and ((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "owner product media insert" on storage.objects for insert to authenticated with check (bucket_id = 'catalog-images' and ((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');
create policy "owner product media delete" on storage.objects for delete to authenticated using (bucket_id = 'catalog-images' and ((select auth.jwt())->'app_metadata'->>'studio_admin') = 'true');

-- Keep client subscriptions synchronized; private inquiry events are RLS-filtered.
alter publication supabase_realtime add table public.products, public.store_settings, public.inquiries;

-- Public product and store configuration seed (no customer or admin credentials).
insert into public.products ("id","title","desc","category","basePrice","image","inStock","turnaroundDays","flowers","colors","popularity","created") values
('bridal-bouquets','Bridal Bouquets','Everlasting bridal arrangements, designed around your day.','bouquets',2999,'20260715_160111.jpg',true,14,array['Roses','Baby''s Breath','Orchids']::text[],array['Pink','White','Beige']::text[],5,'2026-01-10T12:00:00Z'),
('handmade-bouquets','Handmade Bouquets','Signature bouquets in seasonal palettes.','bouquets',1499,'20260715_160112.jpg',true,4,array['Roses','Tulips','Lavender']::text[],array['Red','Lavender','Pink']::text[],4,'2026-02-15T12:00:00Z'),
('single-flowers','Single Flowers','One stem, one story — for quiet gestures.','single',299,'20260715_160333.jpg',true,2,array['Tulips','Roses','Gerbera Daisies']::text[],array['Yellow','Red','Pink']::text[],4,'2026-03-01T12:00:00Z'),
('flower-baskets','Flower Baskets','Woven baskets brimming with soft blooms.','basket',1899,'20260715_160352.jpg',true,5,array['Lilies','Sunflowers','Gerbera Daisies']::text[],array['Yellow','White','Pink']::text[],5,'2026-03-10T12:00:00Z'),
('floral-lamps','Floral Lamps','Sculptural lamps that glow through petals.','lamp',2199,'20260715_160436.jpg',true,7,array['Lilies','Sunflowers']::text[],array['Yellow','Beige']::text[],5,'2026-03-20T12:00:00Z'),
('custom-arrangements','Custom Floral Arrangements','Commission a one-of-a-kind piece tailored to the person, the moment, and the palette you love.','custom',1999,'20260424_155841.jpg',true,10,array['Roses','Lilies','Orchids']::text[],array['Beige','Lavender','Pink']::text[],3,'2026-04-01T12:00:00Z'),
('gift-sets','Personalized Gift Sets','Bespoke gift boxes with flower arrangements, custom cards, and delicate details.','custom',2499,'20260429_172500.jpg',true,8,array['Roses','Tulips']::text[],array['Pink','Red','White']::text[],4,'2026-04-10T12:00:00Z'),
('plushies','Plushie Add-ons','Adorable soft plushies lovingly styled alongside your blooms.','plushies',299,'20251103_180644.jpg',true,2,array[]::text[],array['Beige','White']::text[],4,'2026-04-15T12:00:00Z'),
('fairy-lights','LED Fairy Lights','Warm golden copper string lights to add an ambient glow.','accessories',100,'20251114_171304.jpg',true,1,array[]::text[],array['Yellow']::text[],5,'2026-05-01T12:00:00Z'),
('pearl-accents','Pearl Embellishments','Elegant strands of pearls to highlight bouquet wrappers.','accessories',80,'20251128_092317.jpg',true,1,array[]::text[],array['White']::text[],3,'2026-05-05T12:00:00Z');
insert into public.store_settings (id, "whatsappNumber","email","address","targetAudience","instagram","youtube") values (1, '+919833772211','amrasstudio.co@gmail.com','Margao, Goa, India, 403707','Men & Women','@amrasstudio.co','@amrasstudio');

-- The randomly generated UUID supplied to a guest is a bearer reference, not an enumerable order ID.
-- Return only status (no personal data, dates, totals, addresses, images or order details).
create function studio_private.track_status(reference uuid) returns text language sql stable security definer set search_path = '' as $$
  select status from public.inquiries where id = reference;
$$;
revoke all on function studio_private.track_status(uuid) from public;
grant usage on schema studio_private to anon, authenticated;
grant execute on function studio_private.track_status(uuid) to anon, authenticated;
create function public.track_inquiry(reference uuid) returns text language sql stable security invoker set search_path = '' as $$
  select studio_private.track_status(reference);
$$;
revoke all on function public.track_inquiry(uuid) from public;
grant execute on function public.track_inquiry(uuid) to anon, authenticated;
