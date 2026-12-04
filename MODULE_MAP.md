# 功能定位索引（實際路徑均相對 src/js/）
|需求|入口 / 相關模組|
|---|---|
|應用啟動、場景、渲染排程|app.js、core/engine.js|
|編輯器註冊|app.js、editor/editor-manager.js、editor/editor-base.js|
|天花板配置|editor/panels/ceiling-editor.js、layout/ceiling-layout.js、environment/ceiling.js|
|地毯地磚|editor/panels/ground-editor.js、layout/ground-regions.js、layout/floor-surface.js、layout/carpet-position.js、environment/carpet.js|
|自訂區域|editor/panels/region-editor.js、layout/regions.js、layout/departments.js、environment/departments.js|
|冷氣與照明迴路|editor/panels/circuit-editor-base.js、layout/editor.js、layout/light-circuits.js、environment/light-panels.js、environment/lighting.js|
|平面、樓地板|layout/editor.js、layout/floor-grid.js、layout/geometry.js、layout/levels.js、layout/plan-viewport.js|
|辦公桌、隔板、三層櫃|models/office-desk.js、layout/seat-detail.js、layout/adjacency.js|
|辦公椅、輪子|models/chair.js、core/part-collision.js|
|螢幕、鍵盤、延長線|models/seat-monitor.js、models/seat-accessories.js|
|桌面插座及電線|models/seat-cables.js、layout/seat-wiring.js、layout/seat-wiring-controls.js|
|影印機、碎紙機、紙箱、筆電|models/copier.js、models/equipment.js|
|人物、腳掌|models/avatar.js、models/avatar-foot.js；素材 src/assets/models/avatar/|
|第一、第三人稱及視角|core/camera.js、core/input.js、core/view-settings.js、core/startup-view.js|
|牆窗門|environment/windows.js、environment/wall-joins.js、environment/meeting.js、environment/entrance-door.js、layout/edges.js|
|大樓及日夜|environment/building-body.js、environment/dynamic-building.js、environment/scenery.js、environment/surroundings.js、environment/lighting.js、app.js|
|儲存、匯入匯出|storage/layouts.js、layout/project-dialog.js、layout/project-template.js、version.js|
|效能|core/furniture-lod.js、core/render-performance.js、core/performance-monitor.js、app.js|
|UI|src/index.htm、src/css/main.css、src/css/theme.css、layout/toolbar.js|

- `src/js/objects/model-registry.js`：模型遷移清單與來源分類。
- `src/js/objects/object-manager.js`：主場景及主人物建立的相容路由；不接管原資源生命週期。
- `scripts/model-status.mjs`：建置時生成 `MODEL_STATUS.md`。

preview.2：scripts/build-models.mjs（Hash/快取）、glb-export.mjs（靜態子集）、model-build-list.mjs（建置清單）、dev.mjs（Node HTTP）、clean.mjs（清除 site）。


## preview.3
直立文件分類架 fileSorter 為唯一已遷移模型。src/js/models/fileSorter/model.js 為建模原始碼，index.js 為執行入口；scripts/model-build-list.mjs 註冊建置，cache/models/fileSorter/model.glb 保留，site/js/models/fileSorter/ 只部署 index.js 與 model.glb。app.js 啟動預載；seat-accessories.js 依 registry 路由，主場景、座位預覽共用模板。objects/model-loader.js 僅支援本專案靜態 exporter 子集，不是通用 GLTFLoader；共享幾何及材質保留至頁面結束，實例 transform 獨立。未新增 LOD 檔案，沿用既有 LOD。其他模型與互動未遷移；瀏覽器/GPU 實測待驗證。

P4：src/js/models/cabinet/{model,index,behavior,state}.js；src/js/objects/model-versions.js 為建置生成版本表的來源佔位；scripts/dev.mjs HTTP 快取；tests/cabinet-glb.mjs、tests/http-cache.mjs。

P4.1: `layout/adjacency.js` coordinates shared side supports; `models/office-desk.js` exposes support meshes and shared rounded posts. `tests/desk-shared-support.mjs` verifies adjacency and restoration.

P4.4: upper panel end caps and connector geometry in models/office-desk.js; endpoint insets/reset in layout/adjacency.js.

P5：辦公椅 src/js/models/chair/{model,index,materials,behavior,state}.js；GLB 幾何/UV/命名節點及 extras，原布料 DataTexture、透明網布及 Matcap 由 materials.js 還原，GLB 單獨檢視不等於最終材質。座高、頭枕、腳輪沿用原行為；seat_anchor 隨座高，approach_anchor 朝 -Z；人物坐下與起身尚未實作。沿用現有 LOD，瀏覽器/GPU 待驗證。

P5.3：src/js/layout/editor.js 暫管板面顯示選項、畫布尺寸/輔助線及家具放置預覽；ground-editor.js 管理地材區域資料及舊資料轉換；toolbar.js 管理工具圖示。後續遷移各板面時應將 annotation 繪製抽至 editor-base，板面提供資料。src/index.htm 配色入口分至地材/空間，景色光線不再顯示於配置器。

## P5.6 地材設計器
- `src/js/editor/dialogs/material-designer/editor.js`：`openMaterialDesigner(base,create=false)`，Dialog 建立、表單、儲存、複製、刪除；關閉移除 DOM。
- `preview.js`（同目錄）：`preview(canvas,m)` 繪製平面預覽。
- `src/js/materials/material-library.js`：`normalizeMaterial(m)`、`normalizeLibrary(list)`、`getMaterial(d,id)`、`saveMaterial(d,m)`、`cellColor(m,x,z)`、`packMaterial(T,m)`；資料驗證、查找、更新引用尺寸、配色與 GPU 資料。
- `ground-editor.js`：入口、區域材質選擇、平面繪製；`ground-regions.js`：新增區域時採用自訂尺寸。
- `app.js` configureFloorSurface → `environment/carpet.js`：共用既有地面 Shader，6 texels/region，不新增地磚 Mesh。
- `storage/layouts.js`、`layout/regions.js`、`layout/levels.js`：儲存驗證、區域 ID、樓層複製。
- CSS 暫放 `src/css/main.css`；HTML 由 Dialog 模組建立。地材庫目前以樓層為範圍。

## P5.7 版本資訊
- `src/js/layout/version-info.js`：`initVersionInfo()` 建立獨立 Dialog，左側文件選單、右側非同步讀取及渲染；版本資訊由 `splitChangelog(source)` 取得。
- `src/js/layout/markdown.js`：`renderMarkdown(source)` 回傳安全 HTML，支援標題、清單、表格、粗體、程式碼；不執行原始 HTML。
- `src/css/version-info.css`：專屬雙欄、表格捲動、日夜樣式。
- `scripts/build.mjs`：複製並驗證公開文件 CHANGELOG、ROADMAP、MODULE_MAP、KNOWN_ISSUES、TESTING。
- `src/js/environment/scenery.js`：白天背景上方藍天漸層，夜間保留既有方向漸層。

## P5.8 場景渲染暫停
`src/js/core/render-suspension.js`：`createRenderSuspension(getDialogs, applySize, invalidate)` 回傳 `isPaused()`、`resize()`、`tick()`。app.js 在主迴圈及 resize 使用；Dialog 以 `data-scene-render` 宣告 pause / preview-only / live（預設 live）。版本資訊與地材設計器已接入。`layout/version-info.js` 與 `css/version-info.css` 負責圖示及雙欄樣式。


## P5.9
`src/js/core/render-suspension.js`: createRenderSuspension(getDialogs, applySize, invalidate, {now,delay,event}); resize(true) 初始化，resize() 延後，tick() 釋放，isPaused() 判斷。performance-monitor.js 的 event(type,detail) 記錄事件。
