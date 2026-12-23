#!/usr/bin/env node
/**
 * Zero-Dependency IndexNow Ping Utility for MteSite (https://mtesaudi.com)
 * Notifies Bing, Yandex, and IndexNow-participating AI search engines of updated URLs.
 * Usage: node scripts/utilities/ping-indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const HOST = 'mtesaudi.com';
const KEY = 'mte2026indexnow807aa224';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList })
});

console.log(`IndexNow pinged ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (!res.ok) process.exit(1);

