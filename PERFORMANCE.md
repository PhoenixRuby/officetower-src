# 效能規範
## 現有機制（須保留）
- core/furniture-lod.js：依螢幕像素密度與遲滯切換細節，WeakMap 快取；排除透明、互動 action/adjust、InstancedMesh；以 layer 隱藏小零件，保留 picking 與原始模型。不是獨立 GLB LOD。
- core/render-performance.js：cacheStaticMatrices 固定靜態矩陣、shaderWarmup 排程；動態零件不可誤凍結。
- app.js：invalidateRender、visibilitychange、動畫及場景更新集中管理；新增行為接入既有排程，不新增每物件 RAF。
- models/chair.js：WeakMap 模板及 clone；models/office-desk.js、equipment.js：共用 box geometry 與材質快取。
- core/performance-monitor.js：沿用既有錄製及 summarize；不另造監測 UI。
## 新增功能約束
固定複雜模型優先評估預建 GLB；同型只載入一次，實例狀態獨立。動態尺寸按參數快取。共享資源不可在單一實例刪除時 dispose。拖曳只更新必要 transform，不重建全樓、不每幀儲存。透明與互動節點不得被錯誤合併或裁掉。動畫只更新活躍物件；事件停用須清理。LOD、Instancing、資源引用計數為後續遷移目標，不宣稱全面實作。
## 回歸
npm run test:performance 執行既有 LOD、靜態矩陣、錄製邏輯測試，非 GPU benchmark。固定空樓、50/200 桌、多樓層、拖曳、第一/第三人稱、日夜、反覆新增刪除場景；相同硬體/瀏覽器/解析度比較 FPS、frame time、draw calls、triangles、geometries、textures、載入時間與記憶體。先建立實測基準再設定門檻；目前未測不得填入假數據。


## preview.3
直立文件分類架 fileSorter 為唯一已遷移模型。src/js/models/fileSorter/model.js 為建模原始碼，index.js 為執行入口；scripts/model-build-list.mjs 註冊建置，cache/models/fileSorter/model.glb 保留，site/js/models/fileSorter/ 只部署 index.js 與 model.glb。app.js 啟動預載；seat-accessories.js 依 registry 路由，主場景、座位預覽共用模板。objects/model-loader.js 僅支援本專案靜態 exporter 子集，不是通用 GLTFLoader；共享幾何及材質保留至頁面結束，實例 transform 獨立。未新增 LOD 檔案，沿用既有 LOD。其他模型與互動未遷移；瀏覽器/GPU 實測待驗證。

## P4 HTTP 快取
建置產生 js/objects/model-versions.js，GLB URL 帶 SHA-256 內容 Hash。Node dev server 對匹配 Hash 的 GLB 回傳 public,max-age=31536000,immutable 與 ETag，條件請求 304。正式靜態主機需自行配置同等策略；HTML/JS 保持重新驗證。瀏覽器及 GPU 實測待確認。

P5：辦公椅 src/js/models/chair/{model,index,materials,behavior,state}.js；GLB 幾何/UV/命名節點及 extras，原布料 DataTexture、透明網布及 Matcap 由 materials.js 還原，GLB 單獨檢視不等於最終材質。座高、頭枕、腳輪沿用原行為；seat_anchor 隨座高，approach_anchor 朝 -Z；人物坐下與起身尚未實作。沿用現有 LOD，瀏覽器/GPU 待驗證。

## P5.8 Dialog 渲染策略
Pause / Preview Only 時主場景跳過模擬與 WebGL render，延後 renderer.setSize 與相機投影更新；關閉最後一個暫停 Dialog 後合併尺寸更新並 invalidate。Shader warmup 在暫停時跳過。保留場景資源；RAF 仍有輕量狀態檢查。Live 不暫停。獨立預覽不受主場景 gate 影響。


## P5.9
Resize 期間保留最後畫面，CSS 拉伸；150ms 無 resize 後才更新 WebGL 尺寸。暫停期間不執行主場景 LOD；恢復後依既有規則判斷。

### P5.10
P5.9 報告顯示暫停區間無渲染。P5.10 排除投影矩陣變化被計為相機移動，外觀模式不強制全高細節；待實機重測。首頁不載入 app.js，返回首頁重新載入文件並釋放 WebGL，尚未實作跨頁引擎重用。


## P5.11
P5.10 實測 13.896 秒、5 幀、平均 CPU 25.9ms、5 次 Resize 各一次 setSize，暫停期間 0 幀；LOD 0/0/57、Geometry 1216 全程不變。與 P5.9 場景規模不同。P5.11 縮圖只在返回首頁且無快取時離屏拍攝，不在首頁初始化 WebGL。


## P5.15
首頁 Logo 僅在互動後載入 Three.js，進入配置器前釋放獨立預覽。樓層清單使用既有靜態縮圖或平面預覽。

P5.29：core/building-fade.js 管理暫時材質與像素覆蓋，app.js 同步屋頂、樓層與陰影；600ms 期間更新陰影，結束恢復原材質。Pending Approval。

P5.32：轉場材質閒置分批提交（KHR_parallel_shader_compile；非 GPU 完成保證），效能 JSON 新增快取、轉場、重建、Shader 錯誤及陰影／非陰影呼叫。Pending Approval；瀏覽器待驗證。

P5.33：core/shader-prewarm.js 管理一般及轉場材質候選、每批最多 4 次提交／6ms 軟預算、128 節點；場景重建取消，模式切換與實際 Program 增量觸發。Three.js 原生快取決定實際 GLSL key；HDR source 另提交。GPU 完成、陰影深度及特殊 pass 組合仍待實測，單次 driver 呼叫可能超出預算。轉場首幀提交後使用未截斷時間，物理 dt 不變。

## P5.33.2
Retain previous coverage program references through the replacement transition; release after the first non-transition render. Full scene rebuild remains. Browser GPU verification pending.

### P5.36
Chair proxies: medium 100px / far 45px with hysteresis (115/55px exit, 38px medium-to-far). Shared material-batched geometry, original GLB retained; render-only substitution in overview, disabled during drag and walk/third-person. Logs count proxy chairs and estimated mesh/triangle savings before render passes. Real GPU and visual validation pending. No occlusion or shadow policy changes.
