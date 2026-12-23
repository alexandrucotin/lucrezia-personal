import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Aggiunge la sezione PriceLabs all'ordine della home, subito dopo "Metodo"
 * (o in fondo, se "Metodo" e' nascosto).
 *
 * E' una migrazione a parte perche' Postgres non lascia usare un nuovo valore
 * di un enum nella stessa transazione che lo ha creato.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TEMP TABLE "posto_home" ON COMMIT DROP AS
     SELECT "_parent_id", coalesce(max("_order") FILTER (WHERE "sezione" = 'metodo'), max("_order")) AS "dopo"
     FROM "home_ordine" GROUP BY "_parent_id" HAVING count(*) FILTER (WHERE "sezione" = 'pricelabs') = 0;
   UPDATE "home_ordine" o SET "_order" = o."_order" + 1
     FROM "posto_home" p WHERE o."_parent_id" = p."_parent_id" AND o."_order" > p."dopo";
   INSERT INTO "home_ordine" ("_order", "_parent_id", "id", "sezione")
     SELECT "dopo" + 1, "_parent_id", substr(md5(random()::text), 1, 24), 'pricelabs' FROM "posto_home";

   CREATE TEMP TABLE "posto_versioni" ON COMMIT DROP AS
     SELECT "_parent_id", coalesce(max("_order") FILTER (WHERE "sezione" = 'metodo'), max("_order")) AS "dopo"
     FROM "_home_v_version_ordine" GROUP BY "_parent_id" HAVING count(*) FILTER (WHERE "sezione" = 'pricelabs') = 0;
   UPDATE "_home_v_version_ordine" o SET "_order" = o."_order" + 1
     FROM "posto_versioni" p WHERE o."_parent_id" = p."_parent_id" AND o."_order" > p."dopo";
   INSERT INTO "_home_v_version_ordine" ("_order", "_parent_id", "sezione", "_uuid")
     SELECT "dopo" + 1, "_parent_id", 'pricelabs', substr(md5(random()::text), 1, 24) FROM "posto_versioni";`)
}

/* Le righe vanno tolte prima che la migrazione precedente elimini il valore
   dall'enum. I buchi nella numerazione non contano: vale solo l'ordine. */
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DELETE FROM "home_ordine" WHERE "sezione" = 'pricelabs';
   DELETE FROM "_home_v_version_ordine" WHERE "sezione" = 'pricelabs';`)
}
