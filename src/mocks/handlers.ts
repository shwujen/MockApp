import { http, HttpResponse, delay as mswDelay } from 'msw';

// Helper to simulate network delay
const withDelay = async () => {
  const delayStr = localStorage.getItem('msw_delay') || '0';
  const delayMs = parseFloat(delayStr) * 1000;
  if (delayMs > 0) {
    await mswDelay(delayMs);
  }
};

export const handlers = [
  http.post('/api/login', async ({ request }) => {
    await withDelay();
    const scenario = localStorage.getItem('msw_scenario_login') || 'success';
    
    if (scenario === 'invalid_password') {
      return HttpResponse.json({ message: '密碼錯誤' }, { status: 401 });
    }
    if (scenario === 'email_not_found') {
      return HttpResponse.json({ message: '帳號不存在' }, { status: 401 });
    }
    if (scenario === 'server_error') {
      return HttpResponse.json({ message: '伺服器錯誤，請稍後再試' }, { status: 500 });
    }
    
    // Default success
    const body = await request.json() as any;
    const email = body?.email || '';
    
    return HttpResponse.json({
      accessToken: 'fake.jwt.token',
      user: {
        username: email.split('@')[0] || 'dean',
        role: email.includes('admin') ? 'admin' : 'user'
      }
    }, { status: 200 });
  }),

  http.get('/api/me', async ({ request }) => {
    await withDelay();
    const scenario = localStorage.getItem('msw_scenario_me') || 'success';
    const authHeader = request.headers.get('Authorization');

    if (!authHeader) {
      return HttpResponse.json({ message: '未授權，請重新登入' }, { status: 401 });
    }

    if (scenario === 'token_expired') {
      return HttpResponse.json({ message: '登入已過期，請重新登入' }, { status: 401 });
    }
    if (scenario === 'server_error') {
      return HttpResponse.json({ message: '伺服器錯誤，請稍後再試' }, { status: 500 });
    }

    // Default success, check token
    if (authHeader !== 'Bearer fake.jwt.token') {
      return HttpResponse.json({ message: '無效的 token' }, { status: 401 });
    }

    // Role simulation based on localStorage or default to admin
    const role = localStorage.getItem('user_role') || 'admin';
    const username = localStorage.getItem('user_name') || 'dean';

    return HttpResponse.json({
      username,
      role
    }, { status: 200 });
  }),

  http.get('/api/products', async ({ request }) => {
    await withDelay();
    const scenario = localStorage.getItem('msw_scenario_products') || 'success';
    const authHeader = request.headers.get('Authorization');

    if (!authHeader) {
      return HttpResponse.json({ message: '未授權，請重新登入' }, { status: 401 });
    }

    if (scenario === 'token_expired') {
      return HttpResponse.json({ message: '登入已過期，請重新登入' }, { status: 401 });
    }
    if (scenario === 'server_error') {
      return HttpResponse.json({ message: '伺服器錯誤，請稍後再試' }, { status: 500 });
    }

    // Default success
    return HttpResponse.json({
      products: Array.from({ length: 10 }).map((_, i) => ({
        id: i + 1,
        name: `精選商品 ${i + 1}`,
        price: 100 * (i + 1),
        description: `這是精選商品 ${i + 1} 的詳細描述，非常高品質。`
      }))
    }, { status: 200 });
  })
];
