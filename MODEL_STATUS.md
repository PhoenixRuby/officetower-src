# 模型遷移清單（自動生成）

互動欄為預期能力，尚未逐項驗證；fileSorter 已接入嵌入式配件路由；三層櫃已接入桌子工廠；其他 embedded/environment 尚未遷移。空互動欄表示無專屬互動（已盤點者）。

| ID | 名稱 | 範圍 | 架構 | 模型來源 | 互動能力 | 驗證 |
|---|---|---|---|---|---|---|
| officeDesk | 辦公桌 | scene | legacy | procedural | self, cross-object | review-required |
| copier | 影印機 | scene | legacy | procedural | self, cross-object | review-required |
| shredder | 碎紙機 | scene | legacy | procedural | self, cross-object | review-required |
| paperCarton | A4 紙箱 | scene | legacy | procedural | self, cross-object | review-required |
| laptop | 筆電（獨立） | scene | legacy | procedural | self, cross-object | review-required |
| character | 人物 | avatar | legacy | external | self, cross-object | review-required |
| seat:cabinet | cabinet | embedded | v6 | glb | self, cross-object | drawer behavior; browser-pending |
| seat:chair | chair | embedded | v6 | glb | self, cross-object | height/headrest/casters; seat anchor; sit planned; browser-pending |
| seat:fileSorter | fileSorter | embedded | v6 | glb | 無專屬互動 | no-specific-behavior; browser-pending |
| seat:keypad | keypad | embedded | legacy | procedural | self, cross-object | review-required |
| seat:laptop | laptop | embedded | legacy | procedural | self, cross-object | review-required |
| seat:mechanical | mechanical | embedded | legacy | procedural | self, cross-object | review-required |
| seat:membrane | membrane | embedded | legacy | procedural | self, cross-object | review-required |
| seat:monitor24 | monitor24 | embedded | legacy | procedural | self, cross-object | review-required |
| seat:monitor27 | monitor27 | embedded | legacy | procedural | self, cross-object | review-required |
| seat:monitor32 | monitor32 | embedded | legacy | procedural | self, cross-object | review-required |
| seat:mouse | mouse | embedded | legacy | procedural | self, cross-object | review-required |
| seat:stripIndividual | stripIndividual | embedded | legacy | procedural | self, cross-object | review-required |
| seat:stripMaster | stripMaster | embedded | legacy | procedural | self, cross-object | review-required |
| seat:trayStack | trayStack | embedded | legacy | procedural | self, cross-object | review-required |
| wall | wall | environment | legacy | procedural | 未盤點 | review-required |
| window | window | environment | legacy | procedural | 未盤點 | review-required |
| door | door | environment | legacy | procedural | 未盤點 | review-required |
| pillar | pillar | environment | legacy | procedural | 未盤點 | review-required |
| floor | floor | environment | legacy | procedural | 未盤點 | review-required |
| ceiling | ceiling | environment | legacy | procedural | 未盤點 | review-required |
| paper | A4 紙張 | planned | planned | procedural | cross-object | review-required |
