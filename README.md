# Santa's Chaos 🎄

聖誕派對主持網站，供 18 人進行五關個人積分賽。支援抽籤分組、示範影片、倒數計時、計分、第五名到第一名逐一揭曉，以及聖誕市集投票與兌換。

## 在電腦上執行

使用 Node.js 22 或 24，無須安裝其他套件。於專案根目錄執行：

```sh
node build.mjs
node check.mjs
npm run dev
```

在瀏覽器開啟 http://localhost:3000 。修改原始碼後請重新建置並重啟伺服器。

## 主持操作

1. 在「玩家設定」填入 18 個不重複的名稱。從大廳「示範影片」可匯入並試播各關影片。
2. 使用延伸顯示，按電視圖示，將新視窗移至電視並切換全螢幕。主持台留在筆電。
3. 新增至少三份禮物，開放投票，私下交付個人投票碼。每人選三份不同禮物。也可略過投票。
4. 按順序進行 Blind Makeover、Break Free!、Ocean Turf War、Peek & Seek、Call of the Wild。每局核對分數後再確認。
5. 同分且首獎次數相同時，依現場猜拳調整順序，再逐名揭曉。

## 檔案與部署

- `page.html`、`game.js`、`stage.webp` 是介面、遊戲邏輯與舞台圖。
- `qr/` 包含 QR Code 程式與原授權檔。
- `worker.js` 處理網頁與投票請求。`dist/server/index.js` 為建置後的 Worker，正式環境需綁定名為 `BUCKET` 的 R2 儲存空間。`.openai/hosting.json` 為原網站設定，另建網站時請換用自己的專案 ID。
- 本機測試伺服器使用記憶體模擬投票儲存，重啟後票數會消失。手機無法透過筆電的 localhost 網址連線，正式投票請使用來賓可開啟的 HTTPS 網址。GitHub Pages 單獨無法執行此後端。
- 玩家資料與成績存在主持人瀏覽器的 localStorage，影片存在 IndexedDB。請使用同一台裝置、瀏覽器和網址。儲存庫不含實際玩家資料、票數或匯入的影片檔。

## 影片資源

公開原始碼未附 MP4。若要在本機提供五關預設影片，請將有權使用的影片按遊戲順序放在 `dist/client/videos/game1.mp4` 到 `game5.mp4`。也可以在「示範影片」中更換本機影片。
