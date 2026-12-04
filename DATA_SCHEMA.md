# 資料相容性
權威實作：src/js/storage/layouts.js（validateFloor、專案驗證、IndexedDB），src/js/layout/default-layout.js、project-template.js、seat-wiring.js、light-circuits.js。schemaVersion=1；IndexedDB office-3d-v5 / layouts。樓層 objects 包含 id/type/variant/x/z/rotation/parts；rotation 為 0/90/180/270，officeDesk variant left/right。floorCells、edges、ceilingRegions、groundRegions、departments、palette、ceiling、照明等由既有驗證器正規化。保留既有預設值、識別碼及儲存格式；不要把 GLB 節點或 Three.js 實例寫入配置 JSON。appVersion 為匯出版本資訊，不是 schemaVersion。詳細欄位以驗證器為準，變更須新增相容性測試。

P5.6 可選樓層欄位 `materialLibrary`：陣列最多 100 筆，每筆 `{id:'custom-...',name,kind,a,b,joint,width,depth,gap,pattern}`；尺寸 cm，接縫 mm，色碼 HEX，kind=carpet/tile/wood，pattern=single/checker/stripe/random。groundRegions.material 引用 id；舊值不變。樓層複製地材時連同庫複製。

P5.10：專案新增可選 `updatedAt`（Unix 毫秒），舊存檔無此欄位時顯示未知；儲存時更新。效能紀錄新增 `recordingId`、`endedAt`。


## P5.11
IndexedDB layouts 本機附加欄位 thumbnail（WebP/PNG data URL）、thumbnailLevel（拍攝樓層）；validate/export 不保留，普通配置儲存使縮圖失效，返回首頁再拍攝。


## P5.15
每層 `floorName` 為選填字串，最多 80 字，舊資料預設空字串；與專案 name 獨立。

P5.16：`floorName` 為樓層自訂名稱；`floorThumbnails` 為 IndexedDB 本機快取，鍵為樓層 level，正常配置儲存會清除快取。

- `lastEditedLevel`：本機首頁封面樓層；`floorThumbnails`：按樓層索引的本機圖片。
