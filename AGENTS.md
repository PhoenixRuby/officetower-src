# 開發入口（每次接手先讀）
1. 先讀 MODULE_MAP.md 定位需求，再讀 ARCHITECTURE.md 尾端現況、ROADMAP.md；只檢查相關依賴，不重掃整個專案。
2. 唯一網站原始碼為 src/；禁止直接修改 site/。根目錄 CHANGELOG.md 為版本資訊來源，建置時複製。
3. 每次修改保持既有資料格式、URL 相對路徑、操作及視角；不順便重構其他功能。
4. 編輯器逐一註冊遷移，參照 ceiling/ground；共用功能集中，事件生命週期由 manager 管理。
5. 新模型遵循 MODEL_GUIDE.md、BEHAVIOR_GUIDE.md；效能遵循 PERFORMANCE.md。尚未遷移的模型不得假稱已使用 GLB。
6. 修改後更新模組索引、版本、變更紀錄、測試與必要規範。執行 npm run build、npm test、npm run test:performance；已知失敗見 TESTING.md，不可隱藏或改成成功。瀏覽器未測必須揭露。
7. 交付完整開發 ZIP（不含 site/，保留 cache/models/）；正式上版只取 site/ 內容。不得提交 node_modules。
8. v6 每次只遷移一個模型；先讀 MODEL_STATUS.md，再核對 registry 與實際功能。不得將規劃中的互動標為已實作；外部模型原檔保持不變，Anchor 與骨架適配優先在 JS 實作。

9. Windows 使用 build.bat 產出 site；start.bat 使用 Node 並先建置；交付前仍執行建置驗證，不打包 site。


## preview.3
直立文件分類架 fileSorter 為唯一已遷移模型。src/js/models/fileSorter/model.js 為建模原始碼，index.js 為執行入口；scripts/model-build-list.mjs 註冊建置，cache/models/fileSorter/model.glb 保留，site/js/models/fileSorter/ 只部署 index.js 與 model.glb。app.js 啟動預載；seat-accessories.js 依 registry 路由，主場景、座位預覽共用模板。objects/model-loader.js 僅支援本專案靜態 exporter 子集，不是通用 GLTFLoader；共享幾何及材質保留至頁面結束，實例 transform 獨立。未新增 LOD 檔案，沿用既有 LOD。其他模型與互動未遷移；瀏覽器/GPU 實測待驗證。

P4：cabinet 與 fileSorter 已遷移；GLB URL 內容 Hash 由 build 生成，正式主機需配置快取。主場景 action 與拖曳分流。不可將未經瀏覽器驗證的互動標為已驗收。

P5：辦公椅 src/js/models/chair/{model,index,materials,behavior,state}.js；GLB 幾何/UV/命名節點及 extras，原布料 DataTexture、透明網布及 Matcap 由 materials.js 還原，GLB 單獨檢視不等於最終材質。座高、頭枕、腳輪沿用原行為；seat_anchor 隨座高，approach_anchor 朝 -Z；人物坐下與起身尚未實作。沿用現有 LOD，瀏覽器/GPU 待驗證。

P5.1：區域畫布點選切換；共用 copy 使用箭頭函式包裝 structuredClone，避免瀏覽器 Illegal invocation。

任務矩陣 ROADMAP.md：每項只勾選 TODO / In Progress / Done / Pause / Blocked / Pending Approval / Cancel 之一。交付後為 Pending Approval，使用者確認才可 Done。實際方法及路徑更新 MODULE_MAP.md，未實作只列 ROADMAP。

P5.7：首頁版本資訊讀取建置後的公開 Markdown 文件，禁止手動維護第二份任務矩陣；新增公開文件需更新 build.mjs 白名單。Markdown 原始 HTML 必須跳脫。

Dialog 抬頭須有圖示及標題；文字選單不得繼承全域固定尺寸 icon button。新增 Dialog 須選擇 data-scene-render：pause、preview-only 或 live，未指定預設 live。更新 MODULE_MAP、PERFORMANCE 與 ROADMAP；交付待驗收標記 Pending Approval。


## P5.9
Resize 與 Dialog 暫停須使用共用 render-suspension 模組，錄製版本使用 APP_VERSION。

P5.20 UI 規範：小型載入 Dialog 採 16px 標題、13px 說明及百分比、28px 彩色大樓、8px 青藍 #169BC9 圓角進度條；避免全體文字放大。


P5.38 起依 MODEL-SPEC.md / MODEL-MIGRATION.md；每模型自動驗證、每批人工驗證，保留效能基準。
