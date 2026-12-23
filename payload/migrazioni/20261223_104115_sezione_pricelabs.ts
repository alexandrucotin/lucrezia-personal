import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_home_ordine_sezione" ADD VALUE 'pricelabs' BEFORE 'chiSono';
  ALTER TYPE "public"."enum__home_v_version_ordine_sezione" ADD VALUE 'pricelabs' BEFORE 'chiSono';
  ALTER TABLE "home" ADD COLUMN "pricelabs_mostra" boolean DEFAULT true;
  ALTER TABLE "home" ADD COLUMN "pricelabs_titolo" varchar;
  ALTER TABLE "home" ADD COLUMN "pricelabs_descrizione" varchar;
  ALTER TABLE "home" ADD COLUMN "pricelabs_sfondo_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_pricelabs_mostra" boolean DEFAULT true;
  ALTER TABLE "_home_v" ADD COLUMN "version_pricelabs_titolo" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_pricelabs_descrizione" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_pricelabs_sfondo_id" integer;
  ALTER TABLE "generale" ADD COLUMN "pricelabs_mostra_nel_footer" boolean DEFAULT true;
  ALTER TABLE "generale" ADD COLUMN "pricelabs_link" varchar;
  ALTER TABLE "_generale_v" ADD COLUMN "version_pricelabs_mostra_nel_footer" boolean DEFAULT true;
  ALTER TABLE "_generale_v" ADD COLUMN "version_pricelabs_link" varchar;
  ALTER TABLE "home" ADD CONSTRAINT "home_pricelabs_sfondo_id_media_id_fk" FOREIGN KEY ("pricelabs_sfondo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_pricelabs_sfondo_id_media_id_fk" FOREIGN KEY ("version_pricelabs_sfondo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_pricelabs_pricelabs_sfondo_idx" ON "home" USING btree ("pricelabs_sfondo_id");
  CREATE INDEX "_home_v_version_pricelabs_version_pricelabs_sfondo_idx" ON "_home_v" USING btree ("version_pricelabs_sfondo_id");`)

  /* Titolo, descrizione e link sono obbligatori: senza un valore iniziale il
     sito non si rigenererebbe finche' qualcuno non li scrive nel pannello.
     Si riempiono anche le versioni salvate, cosi' si possono ripristinare. */
  const titolo = 'Partner PriceLabs per il Revenue Management'
  const descrizione =
    'Imposto prezzi e regole sui tuoi obiettivi, ne seguo l’andamento e formo il tuo team a usare lo strumento in autonomia.'
  const link =
    'https://pricelabs-rmpartners.directoryup.com/pricelabs-rm-partners/lucrezia-celeste'

  await db.execute(
    sql`UPDATE "home" SET "pricelabs_titolo" = ${titolo}, "pricelabs_descrizione" = ${descrizione}`
  )
  await db.execute(
    sql`UPDATE "_home_v" SET "version_pricelabs_titolo" = ${titolo}, "version_pricelabs_descrizione" = ${descrizione}`
  )
  await db.execute(sql`UPDATE "generale" SET "pricelabs_link" = ${link}`)
  await db.execute(sql`UPDATE "_generale_v" SET "version_pricelabs_link" = ${link}`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" DROP CONSTRAINT "home_pricelabs_sfondo_id_media_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_pricelabs_sfondo_id_media_id_fk";
  
  ALTER TABLE "home_ordine" ALTER COLUMN "sezione" SET DATA TYPE text;
  DROP TYPE "public"."enum_home_ordine_sezione";
  CREATE TYPE "public"."enum_home_ordine_sezione" AS ENUM('clienti', 'diagnosi', 'servizi', 'risultati', 'metodo', 'chiSono', 'contatti');
  ALTER TABLE "home_ordine" ALTER COLUMN "sezione" SET DATA TYPE "public"."enum_home_ordine_sezione" USING "sezione"::"public"."enum_home_ordine_sezione";
  ALTER TABLE "_home_v_version_ordine" ALTER COLUMN "sezione" SET DATA TYPE text;
  DROP TYPE "public"."enum__home_v_version_ordine_sezione";
  CREATE TYPE "public"."enum__home_v_version_ordine_sezione" AS ENUM('clienti', 'diagnosi', 'servizi', 'risultati', 'metodo', 'chiSono', 'contatti');
  ALTER TABLE "_home_v_version_ordine" ALTER COLUMN "sezione" SET DATA TYPE "public"."enum__home_v_version_ordine_sezione" USING "sezione"::"public"."enum__home_v_version_ordine_sezione";
  DROP INDEX "home_pricelabs_pricelabs_sfondo_idx";
  DROP INDEX "_home_v_version_pricelabs_version_pricelabs_sfondo_idx";
  ALTER TABLE "home" DROP COLUMN "pricelabs_mostra";
  ALTER TABLE "home" DROP COLUMN "pricelabs_titolo";
  ALTER TABLE "home" DROP COLUMN "pricelabs_descrizione";
  ALTER TABLE "home" DROP COLUMN "pricelabs_sfondo_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_pricelabs_mostra";
  ALTER TABLE "_home_v" DROP COLUMN "version_pricelabs_titolo";
  ALTER TABLE "_home_v" DROP COLUMN "version_pricelabs_descrizione";
  ALTER TABLE "_home_v" DROP COLUMN "version_pricelabs_sfondo_id";
  ALTER TABLE "generale" DROP COLUMN "pricelabs_mostra_nel_footer";
  ALTER TABLE "generale" DROP COLUMN "pricelabs_link";
  ALTER TABLE "_generale_v" DROP COLUMN "version_pricelabs_mostra_nel_footer";
  ALTER TABLE "_generale_v" DROP COLUMN "version_pricelabs_link";`)
}
