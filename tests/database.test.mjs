import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
// PostgreSQL WASM executes the real migration. Auth/Storage infrastructure is a minimal local fixture;
// managed JWT issuance, storage HTTP behavior and Realtime still require a dedicated Supabase project.
test("real migration: guest orders, validated price and owner-only changes", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create role anon; create role authenticated; create schema auth; create schema storage;
      grant usage on schema public, auth to anon, authenticated;
      create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb $$;
      create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
      create table storage.objects(id bigint generated always as identity,bucket_id text,name text);
      alter table storage.objects enable row level security;
      grant usage on schema storage to anon,authenticated; grant select,insert,delete on storage.objects to anon,authenticated;
      create publication supabase_realtime;`);
    const migrationDir = new URL("../supabase/migrations/", import.meta.url);
    const migrations = (await readdir(migrationDir)).filter((name) => name.endsWith(".sql")).sort();
    for (const migration of migrations) {
      await db.exec(await readFile(new URL(migration, migrationDir), "utf8"));
    }
    await db.exec("set role anon");
    assert.equal((await db.query("select count(*)::int n from public.products")).rows[0].n, 10);
    await assert.rejects(
      db.exec("update public.products set \"basePrice\"=1 where id='handmade-bouquets'"),
    );
    await assert.rejects(db.query("select * from public.inquiries"));
    const insert = `insert into public.inquiries (id,name,phone,email,silhouette,"shippingAddress",pincode,"estimatedTotal",items) values ($1,'Test Buyer','919876543210','','Store order','Example address', '403707',$2,$3::jsonb)`;
    const reference = "d37ea3be-812a-4a94-b4df-842bff352fb0";
    const cart = JSON.stringify([{ productId: "handmade-bouquets", quantity: 2 }]);
    await assert.rejects(
      db.query(insert, ["d37ea3be-812a-4a94-b4df-842bff352fb9", 1, cart]),
      /Prices changed/,
    );
    await db.query(insert, [reference, 2998, cart]);
    await assert.rejects(db.query(insert, [reference, 2998, cart]), /duplicate key/);
    assert.equal(
      (await db.query("select public.track_inquiry($1) status", [reference])).rows[0].status,
      "Pending",
    );
    assert.equal(
      (
        await db.query("select public.track_inquiry($1) status", [
          "6b41b3cc-9b01-4c20-9b58-db84b884bd40",
        ])
      ).rows[0].status,
      null,
    );
    await db.exec("reset role; set role authenticated;");
    assert.equal((await db.query("select count(*)::int n from public.inquiries")).rows[0].n, 0);
    assert.equal(
      (
        await db.query(
          "update public.products set \"basePrice\"=1 where id='handmade-bouquets' returning id",
        )
      ).rows.length,
      0,
    );
    await db.exec(
      `select set_config('request.jwt.claims','{"sub":"a0000000-0000-0000-0000-000000000000","app_metadata":{"studio_admin":true}}',false);`,
    );
    // A regular authenticated user cannot create or delete products.
    await db.exec("select set_config('request.jwt.claims','{}',false)");
    await assert.rejects(
      db.exec(
        `insert into public.products (id,title,category,"basePrice",image) values ('rls-test','RLS test','single',10,'single.webp')`,
      ),
    );
    assert.equal(
      (await db.query("delete from public.products where id='handmade-bouquets' returning id")).rows
        .length,
      0,
    );
    await db.exec(
      `select set_config('request.jwt.claims','{"app_metadata":{"studio_admin":true}}',false)`,
    );
    await db.exec(
      `insert into public.products (id,title,category,"basePrice",image) values ('rls-test','RLS test','single',10,'single.webp')`,
    );
    assert.equal(
      (await db.query("delete from public.products where id='rls-test' returning id")).rows.length,
      1,
    );
    const inquiry = (await db.query("select * from public.inquiries")).rows[0];
    assert.equal(inquiry.budget, "2998.00");
    assert.equal(inquiry.items[0].unitPrice, 1499);
    assert.equal(inquiry.items[0].title, "Handmade Bouquets");
    await db.query("update public.inquiries set status=$1 where id=$2", ["In Progress", reference]);
    await assert.rejects(
      db.query("update public.inquiries set budget=$1 where id=$2", ["1", reference]),
    );
    await db.exec(
      "update public.products set \"inStock\"=false where id='handmade-bouquets'; reset role; set role anon;",
    );
    await assert.rejects(
      db.query(insert, ["efeb0756-c02b-4b42-b272-3a72cfc76507", 2998, cart]),
      /no longer available/,
    );
  } finally {
    await db.close();
  }
});
