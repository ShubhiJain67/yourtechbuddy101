// One-time setup for browser notifications (run from the api folder):  node scripts/vapid.mjs
// Makes the key pair that signs pop-ups: the public key goes into wrangler.toml, the private key straight into
// Cloudflare as a secret (it is never printed or saved in a file). Run it once; running it again replaces the keys,
// and everyone who turned pop-ups on would have to turn them on again.
import { webcrypto as crypto } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const b64u = (buf) => Buffer.from(buf).toString('base64url');
const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const jwk = await crypto.subtle.exportKey('jwk', pair.privateKey);
const pub = b64u(Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, 'base64url'), Buffer.from(jwk.y, 'base64url')]));

const r = spawnSync('npx', ['wrangler', 'secret', 'put', 'VAPID_PRIVATE_KEY'], { input: jwk.d, stdio: ['pipe', 'inherit', 'inherit'] });
if (r.status !== 0) { console.error('\nCould not save the private key to Cloudflare. Nothing was changed.'); process.exit(1); }

const toml = readFileSync('wrangler.toml', 'utf8');
const line = `VAPID_PUBLIC_KEY = "${pub}"`;
writeFileSync('wrangler.toml', /^VAPID_PUBLIC_KEY = .*$/m.test(toml) ? toml.replace(/^VAPID_PUBLIC_KEY = .*$/m, line) : toml.replace(/^\[vars\]\s*$/m, `[vars]\n# browser notifications: public half of the key pair (the private half is the VAPID_PRIVATE_KEY secret)\n${line}`));
console.log('\n✅ Browser notification keys are set. Now run:  npx wrangler deploy');
