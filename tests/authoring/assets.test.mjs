import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {canonicalKatexLicense} from '../../scripts/authoring/canonical-katex-license.mjs';

test('generated font notice preserves text with deterministic UTF-8/LF bytes',()=>{
  const lf='Copyright — example\nReserved Font Name Example.\n\nOFL text.\n';
  const bytes=canonicalKatexLicense(lf);
  assert.deepEqual(canonicalKatexLicense(lf.replaceAll('\n','\r\n')),bytes);
  assert.deepEqual(canonicalKatexLicense(lf.replaceAll('\n','\r')),bytes);
  assert.equal(bytes.toString('utf8'),lf);
  assert.deepEqual(canonicalKatexLicense(bytes.toString('utf8')),bytes);
});

test('font notice manifest agrees with canonical bytes and Git clean normalization',()=>{
  const path='public/fonts/katex/LICENSE.txt';
  const text=readFileSync(path,'utf8');
  const lf=canonicalKatexLicense(text),crlf=Buffer.from(lf.toString().replaceAll('\n','\r\n'));
  const manifest=JSON.parse(readFileSync('scripts/authoring/katex-assets.json','utf8'));
  assert.equal(createHash('sha256').update(lf).digest('hex'),manifest.fontLicenseSha256,
    `${path}: expected hash must describe the canonical notice that Git distributes`);
  const hash=(bytes,options)=>execFileSync('git',['hash-object',...options,'--stdin'],{input:bytes,encoding:'utf8'}).trim();
  const raw=hash(lf,['--no-filters']);
  assert.equal(hash(lf,['--path='+path]),raw);
  assert.equal(hash(crlf,['--path='+path]),raw,
    `${path}: Git must store the same canonical bytes for LF and CRLF generator input`);
});
