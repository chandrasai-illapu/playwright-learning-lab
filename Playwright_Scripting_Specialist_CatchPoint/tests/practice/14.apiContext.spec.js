import {test, request, expect} from '@playwright/test';

test('API context', async() => {

   
    const apiContext = await request.newContext();
    const resp = await apiContext.get('https://api.github.com/users/octocat')
    const data = await resp.json();
    expect.soft(data.login).toBe('octocat');
    expect.soft(resp.status()).toBe(200);
    expect.soft(resp.ok()).toBeTruthy();
    expect.soft(resp.statusText()).toBe('OK');
    expect.soft(resp.headers()['content-type']).toContain('application/json');
   
})
