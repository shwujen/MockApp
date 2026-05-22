# MockApp Frontend Project

這是一個使用 Vite + React + TypeScript 建立的視覺化管理介面前端專案。
包含 JWT Token 驗證機制、Protected Route、Role-based Access Control (RBAC) 以及透過 MSW 提供的 Mock API 與手動測試面板。

## 安裝指令

```bash
npm install
```

## 啟動指令

在開發模式下啟動，並套用 `.env` 中 `VITE_USE_MSW=true` 設定啟用 MSW：

```bash
npm run dev
```

## 跑測試指令

目前尚未加入專門的 Unit Test 框架，但若您後續加上 vitest，可執行：

```bash
npm run test
```

或使用 Vite 提供的 TypeScript 型別檢查：

```bash
npm run build
```

## 手動測試流程清單

請在啟動專案後，打開 `http://localhost:5173`。點擊右下角的**齒輪圖示**開啟「手動測試面板」進行以下測試：

### 1. 登入成功
- **面板設定**：POST /api/login 選擇 `Success`
- **操作**：進入 `/login`，輸入有效 Email (例 `admin@test.com` 取得 admin 權限，或 `user@test.com` 取得 user 權限) 與密碼（大於 8 碼且包含英數字，例 `testpass123`），點擊登入。
- **結果**：登入成功並導向 Dashboard。

### 2. 登入失敗 (401 密碼錯誤)
- **面板設定**：POST /api/login 選擇 `Invalid Password`
- **操作**：輸入符合格式的帳密後點擊登入。
- **結果**：按鈕顯示 Loading，隨後顯示紅色錯誤訊息「密碼錯誤」。

### 3. Token 過期 (401 Expired)
- **面板設定**：GET /api/me 或 GET /api/products 選擇 `Token Expired (401)`
- **操作**：在 Dashboard 頁面重新整理（或切換頁面）。
- **結果**：API 回傳 401，畫面自動被導向回 `/login`，並顯示錯誤訊息「登入已過期，請重新登入」。

### 4. 權限測試 (RBAC)
- **操作**：使用包含 `admin` 的 email 登入（如 `admin@test.com`），上方導覽列會顯示 `Admin Panel`，點擊可進入管理員頁面。
- **操作**：使用不含 `admin` 的 email 登入（如 `user@test.com`），導覽列不會顯示 `Admin Panel`。若手動輸入 URL `/admin`，將會自動被重定向回 `/dashboard`。

### 5. 伺服器錯誤 (500) + Retry
- **面板設定**：將任意 API 設為 `Server Error (500)`
- **操作**：觸發該 API（如重整 Dashboard）。
- **結果**：頁面會顯示紅色錯誤訊息（如「伺服器錯誤，請稍後再試」）。
- **Retry**：將面板改回 `Success`，重新整理頁面，資料即可正常載入。

### 6. API 延遲測試 (Delay)
- **面板設定**：API 延遲秒數 選擇 `0.5s` 或 `1.0s`
- **操作**：點擊登入或進入 Dashboard。
- **結果**：可觀察到按鈕出現 spinner 或畫面出現 Loading 轉圈動畫，符合真實網路延遲情境。

### 7. 一鍵清除 Token
- **面板設定**：點擊最下方的「清除 Token」按鈕。
- **結果**：系統清除 localStorage 的 auth 資料，並自動回到 Login 頁面。
