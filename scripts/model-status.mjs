import {writeFileSync} from 'node:fs';
import {modelRegistry} from '../src/js/objects/model-registry.js';
const rows=Object.values(modelRegistry);
const lines=['# 模型遷移清單（自動生成）','','互動欄為預期能力，尚未逐項驗證；fileSorter 已接入嵌入式配件路由；三層櫃已接入桌子工廠；其他 embedded/environment 尚未遷移。空互動欄表示無專屬互動（已盤點者）。','', '| ID | 名稱 | 範圍 | 架構 | 模型來源 | 互動能力 | 驗證 |','|---|---|---|---|---|---|---|'];
for(const r of rows)lines.push(`| ${r.id} | ${r.label} | ${r.scope} | ${r.architecture} | ${r.modelType} | ${r.interactions.join(', ')||(r.architecture==='v6'?'無專屬互動':'未盤點')} | ${r.interactionStatus} |`);
writeFileSync(new URL('../MODEL_STATUS.md',import.meta.url),lines.join('\n')+'\n');
