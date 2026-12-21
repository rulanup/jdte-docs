import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readMeta } from '../lib/meta.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'meta');

/** 写一份临时 gradle.properties 并登记清理。 */
function tmpProps(t, content) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'jdte-meta-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, 'gradle.properties'), content, 'utf8');
  return root;
}

test('readMeta 从 gradle.properties 取版本与依赖', () => {
  assert.deepEqual(readMeta(dir), {
    modId: 'jdte',
    modVersion: '0.6.5.9',
    minecraftVersion: '1.21.1',
    neoVersionRange: '[21.1.216,)',
    jdtModVersion: '1.5.7',
    aeAddonModId: 'jdte_ae',
  });
});

test('readMeta 缺键时抛错并指明键名', (t) => {
  const missingMinecraft = tmpProps(t, 'mod_id=jdte\r\nmod_version=0.6.5.9\r\n');
  assert.throws(() => readMeta(missingMinecraft), /minecraft_version/);
  const missingModId = tmpProps(t, '# 只有注释\nminecraft_version=1.21.1\n');
  assert.throws(() => readMeta(missingModId), /mod_id/);
});

test('readMeta 兼容 CRLF 与键值两侧空白，忽略注释、空行与无关键', (t) => {
  const root = tmpProps(t, [
    '# mod_version=9.9.9',
    '',
    ' mod_id = jdte ',
    'unrelated_key=whatever',
    'minecraft_version=1.21.1',
    'neo_version_range=[21.1.216,)',
    'mod_version=0.6.5.9',
    'jdt_mod_version=1.5.7',
    'ae_addon_mod_id=jdte_ae',
    '',
  ].join('\r\n'));
  assert.deepEqual(readMeta(root), {
    modId: 'jdte',
    modVersion: '0.6.5.9',
    minecraftVersion: '1.21.1',
    neoVersionRange: '[21.1.216,)',
    jdtModVersion: '1.5.7',
    aeAddonModId: 'jdte_ae',
  });
});
