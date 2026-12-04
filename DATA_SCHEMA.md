# 資料相容性
權威實作：src/js/storage/layouts.js（validateFloor、專案驗證、IndexedDB），src/js/layout/default-layout.js、project-template.js、seat-wiring.js、light-circuits.js。schemaVersion=1；IndexedDB office-3d-v5 / layouts。樓層 objects 包含 id/type/variant/x/z/rotation/parts；rotation 為 0/90/180/270，officeDesk variant left/right。floorCells、edges、ceilingRegions、groundRegions、departments、palette、ceiling、照明等由既有驗證器正規化。保留既有預設值、識別碼及儲存格式；不要把 GLB 節點或 Three.js 實例寫入配置 JSON。appVersion 為匯出版本資訊，不是 schemaVersion。詳細欄位以驗證器為準，變更須新增相容性測試。

P5.6 可選樓層欄位 `materialLibrary`：陣列最多 100 筆，每筆 `{id:'custom-...',name,kind,a,b,joint,width,depth,gap,pattern}`；尺寸 cm，接縫 mm，色碼 HEX，kind=carpet/tile/wood，pattern=single/checker/stripe/random。groundRegions.material 引用 id；舊值不變。樓層複製地材時連同庫複製。
