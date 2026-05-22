你是資深前端工程師，了解如何做出有視覺設計感的網頁。根據下面需求建立前端專案：
- 登入成功/失敗流程
- JWT Token 儲存與帶入 API request
- Protected Route（未登入不可進入）
- Role-based 權限（admin 跟一般 user 能看到的頁面不同）
- 使用 MSW 做 Mock Server
- API 使用 axios 呼叫

## 技術與限制
1) 使用 Vite + React + TypeScript
2) Token 存在 localStorage
3) 請提供一個「手動測試面板」(dev-only)，可切換 mock api 情境：
   - 情境
    - POST /api/login: success / invalid_password / email_not_found / server_error
    - GET /api/me: success / token_expired / server_error
    - GET /api/products: success / server_error
   - 一鍵清除 token
   - 回傳延遲秒數（0/0.5s/1s），用來驗證 loading 畫面
   面板可做成畫面右下角的小浮窗即可
9) 生產環境不得啟用 MSW（要用環境變數控制，例如 VITE_USE_MSW=true 才啟用）

## 功能頁面
A) /login
- 有 email/password 輸入框與登入按鈕
    - 按下登入時，會檢查是否為 email 格式，password 是否大於 8 碼並且為英文數字混合，通過驗證才會呼叫 API
- 登入中顯示 loading
- 登入成功導向 /dashboard
- 呼叫 API 登入失敗，會顯示對應錯誤訊息（中文顯示）

B) /dashboard（Protected）
- 顯示：Welcome, {username}
- 用 mock 展示 3 個商品
- 進來時會呼叫 /api/me 取得使用者資料
- 若 token 無效（/api/me 回 401），要清 token 並導回 /login，並顯示 auth expired 類訊息

C) /admin（Protected + RBAC）
- 只有 role=admin 才能看到頁面內容
- 畫面會有權限的提示訊息
- 若 role 不足，導向到 dashboard 頁面

## MSW Mock API 規格（請照此實作）
1) POST /api/login
- success: 200 { accessToken: "fake.jwt.token", user: { username:"dean", role:"admin" 或 "user" } }
- invalid_password: 401 { message: "密碼錯誤" }
- email_not_found: 401 { message: "帳號不存在" }
- server_error: 500 { message: "伺服器錯誤，請稍後再試" }
- delay 要可套用在所有 API

2) GET /api/me
- 若 request 沒有 Authorization header：401 { message: "未授權，請重新登入" }
- token_expired: 401 { message: "登入已過期，請重新登入" }
- server_error: 500 { message: "伺服器錯誤，請稍後再試" }
- success: 200 { username:"dean", role:"admin" or "user" }

3) GET /api/products
- 若 request 沒有 Authorization header：401 { message: "未授權，請重新登入" }
- token_expired: 401 { message: "登入已過期，請重新登入" }
- server_error: 500 { message: "伺服器錯誤，請稍後再試" }
- success: 200 { products: [{ id: 1, name: "商品名稱", price: 100, description: "商品描述" }, ...] }（至少回傳 10 筆商品資料）

※ 情境切換的來源：手動測試面板寫入 localStorage（例如 msw_scenario, msw_delay），MSW handler 讀取它來決定回應。

## 額外要求
- 請把 MSW 的啟動放在 src/main.tsx，且由環境變數控制
- MSW 在測試環境使用 msw/node 的 setupServer
- 撰寫專案 README.md，說明使用方式
    - 安裝指令
    - 啟建指令（dev 模式啟用 MSW）
    - 跑測試指令
    - 以及「手動測試流程清單」（success/401/403/expired/delay/500+retry）每個情境怎麼操作
