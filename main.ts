// Build script: kumpulkan app/ dan screenshots/ ke folder keluaran, lalu tulis dossier.json.
import { buildDossier } from './vendor/makefun-frontend.ts';
import { writeFileSync } from 'node:fs';
import { cp, mkdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const sini = dirname(fileURLToPath(import.meta.url));
const halaman = join(sini, 'app', 'index.html');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

async function pastikanHalamanAda(): Promise<void> {
  try {
    const info = await stat(halaman);
    if (!info.isFile()) throw new Error('bukan berkas');
  } catch {
    throw new Error(
      'app/index.html tidak ditemukan. Jalankan skrip ini dari akar repositori setelah situs dibuat.'
    );
  }
}

async function salinSumber(): Promise<void> {
  await mkdir(out, { recursive: true });
  await cp(join(sini, 'app'), join(out, 'app'), { recursive: true });

  try {
    await cp(join(sini, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  } catch {
    // folder tangkapan layar belum ada — tidak masalah
  }
}

async function jalankan(): Promise<void> {
  await pastikanHalamanAda();
  await salinSumber();

  const dossier = await buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);

  console.log(`selesai: app/ dan screenshots/ disalin ke ${out}, dossier.json ditulis`);
}

jalankan().catch((err: unknown) => {
  console.error('gagal membangun dossier:', err instanceof Error ? err.message : err);
  process.exit(1);
});
