import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const bookDir = path.join(rootDir, 'book');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(full);
    }
  }
  return files;
}

function stripCode(content) {
  let cleaned = content.replace(/```[\s\S]*?```/g, '');
  cleaned = cleaned.replace(/`[^`\n]+`/g, '');
  return cleaned;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fm = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx > 0) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      fm[key] = val;
    }
  }
  return fm;
}

function checkMathBalance(raw, relPath, errors) {
  const text = stripCode(raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, ''));
  const blockCount = (text.match(/\$\$/g) || []).length;
  if (blockCount % 2 !== 0) {
    errors.push(`${relPath}: jumlah delimiter $$ tidak genap (${blockCount})`);
  }
  const withoutBlocks = text.replace(/\$\$[\s\S]*?\$\$/g, '');
  let singleCount = 0;
  for (let i = 0; i < withoutBlocks.length; i++) {
    if (withoutBlocks[i] === '$' && withoutBlocks[i - 1] !== '\\') {
      singleCount++;
      if (singleCount % 2 === 1 && i > 0 && /[A-Za-z0-9]/.test(withoutBlocks[i - 1])) {
        const snippet = withoutBlocks.slice(Math.max(0, i - 6), Math.min(withoutBlocks.length, i + 16));
        errors.push(`${relPath}: delimiter $ pembuka menempel huruf/angka -> "${snippet}"`);
      }
    }
  }
  if (singleCount % 2 !== 0) {
    errors.push(`${relPath}: jumlah delimiter $ inline tidak genap (${singleCount})`);
  }

  for (const line of text.split(/\r?\n/)) {
    if (/^>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\].*\$/.test(line)) {
      errors.push(`${relPath}: judul alert GitHub/VitePress berisi $ yang tidak dirender -> ${line}`);
    }
  }
}

function checkLinksAndImages(raw, filePath, relPath, errors) {
  const dir = path.dirname(filePath);
  const text = stripCode(raw);

  const imgRegex = /!\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while ((m = imgRegex.exec(text)) !== null) {
    const target = m[1].split('#')[0].split('?')[0].trim();
    if (!target || target.startsWith('http://') || target.startsWith('https://')) continue;
    const resolved = target.startsWith('/')
      ? path.join(bookDir, target.slice(1))
      : path.resolve(dir, target);
    if (!fs.existsSync(resolved)) {
      errors.push(`${relPath}: gambar tidak ditemukan -> ${target}`);
    }
  }

  const linkRegex = /(?<!!)\[[^\]]+\]\(([^)]+)\)/g;
  while ((m = linkRegex.exec(text)) !== null) {
    const rawTarget = m[1].trim();
    if (
      !rawTarget ||
      rawTarget.startsWith('#') ||
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:')
    ) {
      continue;
    }
    const target = rawTarget.split('#')[0].split('?')[0];
    if (!target) continue;
    let resolved = target.startsWith('/')
      ? path.join(bookDir, target.slice(1))
      : path.resolve(dir, target);

    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      resolved = path.join(resolved, 'index.md');
    } else if (!fs.existsSync(resolved) && !resolved.endsWith('.md')) {
      if (fs.existsSync(`${resolved}.md`)) {
        resolved = `${resolved}.md`;
      } else if (fs.existsSync(path.join(resolved, 'index.md'))) {
        resolved = path.join(resolved, 'index.md');
      }
    }
    if (!fs.existsSync(resolved)) {
      errors.push(`${relPath}: tautan internal rusak -> ${rawTarget}`);
    }
  }
}

function checkDetailsBalance(raw, relPath, errors) {
  const text = stripCode(raw);
  const opens = (text.match(/<details>/g) || []).length;
  const closes = (text.match(/<\/details>/g) || []).length;
  if (opens !== closes) {
    errors.push(`${relPath}: tag <details> (${opens}) dan </details> (${closes}) tidak seimbang`);
  }
}

function main() {
  if (!fs.existsSync(bookDir)) {
    console.error('Folder book/ belum ditemukan.');
    process.exit(1);
  }

  const mdFiles = walk(bookDir);
  const errors = [];
  let chapterCount = 0;

  for (const filePath of mdFiles) {
    const relPath = path.relative(rootDir, filePath).replace(/\\/g, '/');
    const raw = fs.readFileSync(filePath, 'utf8');

    checkMathBalance(raw, relPath, errors);
    checkLinksAndImages(raw, filePath, relPath, errors);
    checkDetailsBalance(raw, relPath, errors);

    const isChapter = /^book\/0[0-5]-/.test(relPath);
    if (isChapter) {
      chapterCount++;
      const fm = parseFrontmatter(raw);
      if (!fm || !fm.title || !fm.chapter || !fm.level) {
        errors.push(`${relPath}: frontmatter wajib (title, chapter, level) belum lengkap`);
      }
      if (!raw.includes('## Tujuan Belajar')) {
        errors.push(`${relPath}: bagian "## Tujuan Belajar" belum ada`);
      }
      if (!raw.includes('## Latihan Mandiri')) {
        errors.push(`${relPath}: bagian "## Latihan Mandiri" belum ada`);
      }
      if (!raw.includes('## Rangkuman')) {
        errors.push(`${relPath}: bagian "## Rangkuman" belum ada`);
      }
      if (!raw.includes('<details>')) {
        errors.push(`${relPath}: belum ada pembahasan tersembunyi (<details>) untuk active recall`);
      }
    }
  }

  console.log(`Terperiksa: ${mdFiles.length} berkas Markdown (${chapterCount} bab inti).`);
  if (errors.length > 0) {
    console.error(`Ditemukan ${errors.length} masalah:`);
    for (const err of errors) {
      console.error(` - ${err}`);
    }
    process.exit(1);
  }
  console.log('Semua pemeriksaan struktur buku, tautan, gambar, dan LaTeX lolos.');
}

main();
