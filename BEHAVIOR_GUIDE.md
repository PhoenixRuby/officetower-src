# 行為規範（目標架構）
Model 只負責造型；Behavior 負責操作、動畫及事件；State 負責各實例狀態；Editor 負責配置。所有物件走共用載入/初始化/註冊流程，有 behavior 才掛載。行為以穩定節點名稱綁定，初始化檢查缺失節點；抽屜、輪子、紙匣等保留獨立 transform/pivot。不在共享模板保存個別狀態，不任意修改共享材質。集中更新活躍動畫，停止後解除排程及事件，刪除時釋放自有資源。遷移前後驗證選取、拖曳、旋轉、儲存與專屬互動。現有行為仍散布於模型、app.js、seat-detail 等，尚未全面拆分。

## v6 跨物件契約（待實作）
自身與跨物件能力可並存；規劃與已驗證能力必須區分。InteractionManager 協調紙箱取紙、紙張轉移、人物坐椅及起身；雙方透過能力與 Anchor 交換資訊，不直接依賴對方內部模型。座位佔用、取消、刪除、樓層切換需清理狀態；外部人物骨架適配及動畫重定向按模型驗證。現版紙箱原始程式可開蓋及縮減紙堆，跨設備轉移未在該工廠確認，不宣稱已完成。

P4：cabinet 每個實例獨立 drawer state，座位預覽及主場景共用 behavior；主場景 action 點擊優先於 movablePart 拖曳，超過 5px 或取消不觸發。

P5：辦公椅 src/js/models/chair/{model,index,materials,behavior,state}.js；GLB 幾何/UV/命名節點及 extras，原布料 DataTexture、透明網布及 Matcap 由 materials.js 還原，GLB 單獨檢視不等於最終材質。座高、頭枕、腳輪沿用原行為；seat_anchor 隨座高，approach_anchor 朝 -Z；人物坐下與起身尚未實作。沿用現有 LOD，瀏覽器/GPU 待驗證。
