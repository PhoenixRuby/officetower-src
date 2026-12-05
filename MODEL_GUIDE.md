# 模型規範（目標架構，逐一遷移）
每個物件 src/models/<id>/model.js 必須存在，index.js 為註冊入口，behavior.js 選用。外部模型的 model.js 定義來源、比例及節點契約，不重新生成外部素材。固定模型輸出 cache/models/<id>/model.glb，正式 site/models/<id>/model.glb 與 index.js、behavior.js 同目錄；固定模型不必部署建模原始碼，參數化模型保留執行時 model.js。LOD 檔案按需同目錄。模型節點名稱穩定、唯一，保留 pivot、可動零件、材質、單位（公尺）、碰撞及互動契約；不能假設 GLB 保留 JS 或所有 userData/shader。建置 Hash 包含傳遞依賴、素材、參數、Three 版本及 exporter 版本；無變更沿用快取，缺失或損壞重新生成。只修改 behavior 不重建模型。載入後快取模板，獨立 transform/state，共享安全的 GPU 資源。先驗證外觀、節點、互動、效能再切換正式載入；保留舊路徑作過渡。63.2.90 尚未加入 exporter、GLB 快取或 registry runtime；現有模型仍位於 src/js/models/。

## v6 preview.1
實際目錄統一為 src/js/models/<id>/，部署 site/js/models/<id>/；生成 GLB 與執行 JS 同目錄，cache/models/<id>/ 為建置快取。所有遷移物件保留原始 model.js。外部素材保持原檔，model.js 適配來源、比例、骨架與動作；可在載入後將 Anchor 掛到骨骼，不假設坐下動畫存在。家具 Anchor 使用穩定命名節點、局部座標與朝向，例如 seat_anchor、approach_anchor、paper_input；建置驗證節點與 pivot。Registry 的 architecture 與 modelType 獨立；MODEL_STATUS.md 自動生成。preview.1 僅接入舊工廠路由，尚無 GLB exporter 或新模型 provider。

## preview.2 實作範圍
scripts/model-build-list.mjs 顯式列出 source 與 dependencies（含所有傳遞依賴及 Three 檔案）；未自動分析 import，漏列會造成快取失效判斷不完整。build-models.mjs 驗證輸出 SHA256，生成至 cache，build.mjs 複製至 site。glb-export.mjs 僅支援不透明、無貼圖的靜態標準材質 mesh/group 與命名節點；骨架、動畫、特殊材質及其他特性不在此試點範圍。正式清單空白，尚未切換任何物件。後續需正式 GLTF loader 及視覺比對。


## preview.3
直立文件分類架 fileSorter 為唯一已遷移模型。src/js/models/fileSorter/model.js 為建模原始碼，index.js 為執行入口；scripts/model-build-list.mjs 註冊建置，cache/models/fileSorter/model.glb 保留，site/js/models/fileSorter/ 只部署 index.js 與 model.glb。app.js 啟動預載；seat-accessories.js 依 registry 路由，主場景、座位預覽共用模板。objects/model-loader.js 僅支援本專案靜態 exporter 子集，不是通用 GLTFLoader；共享幾何及材質保留至頁面結束，實例 transform 獨立。未新增 LOD 檔案，沿用既有 LOD。其他模型與互動未遷移；瀏覽器/GPU 實測待驗證。

P4：cabinet 使用命名 drawer_1~3、front/handle 節點，建置快取與 fileSorter 相同；部署 GLB URL 由生成的 model-versions.js 提供內容 Hash。模型原始碼不部署。

P5：辦公椅 src/js/models/chair/{model,index,materials,behavior,state}.js；GLB 幾何/UV/命名節點及 extras，原布料 DataTexture、透明網布及 Matcap 由 materials.js 還原，GLB 單獨檢視不等於最終材質。座高、頭枕、腳輪沿用原行為；seat_anchor 隨座高，approach_anchor 朝 -Z；人物坐下與起身尚未實作。沿用現有 LOD，瀏覽器/GPU 待驗證。


P5.38 新資源規範見 MODEL-SPEC.md；manifest schema 為草案，建置已接入 GLB 子集驗證。
