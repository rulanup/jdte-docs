// 只输出新版指南，手工比对后再修改已校订的 Markdown。
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { requireSource, repoRoot } from './lib/paths.mjs';
import { convertGuide } from './lib/guide.mjs';

const page = process.argv[2];
if (!/^[a-z]+\/[a-z0-9-]+$/.test(page)) throw Error('请指定页面，例如 node tools/guide.mjs machines/greenhouse');
const md = fs.readFileSync(path.join(repoRoot(),'content/pages',page+'.md'),'utf8');
const {guide} = parse(md.split(/^---\s*$/m)[1]);
if (!guide) throw Error('该页为手写内容');
const file = path.join(requireSource(),'src/main/resources/assets/jdte/guides/jdte/guide',guide.file);
console.log(convertGuide(fs.readFileSync(file,'utf8'),guide));
