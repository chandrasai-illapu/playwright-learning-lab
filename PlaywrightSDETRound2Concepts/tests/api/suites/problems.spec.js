import {test, expect, request} from '@playwright/test' ;
// const {test, expect, request} = require('@playwright/test');
const {API_USERNAME, API_PASSWORD} =  'process.env';
import {z} from 'zod' ;

//best approach
test("Simple API validation", async ({request}) => {
    const resp = await request.post('https://deloitte/api/users', {
        headers : {
            'Content-Type': 'application/json'
        },
        data: {
            userName: "Chandra",
            role: "Senior SDET",
        }
    })

    const body = await resp.json();
    console.log(body);


    expect.soft(resp.status()).toBe(201);
    expect.soft(body).toHaveProperty('id');
    expect.soft(body.userName).toBe("Chandra");
    expect.soft(body.role).toBe("Senior SDET");


})
 
//harder to read 
test("Simple API validation in Promise Chaining Style", async ({request}) => {
    await request.post('https://deloitte/api/users', {
        headers : {
            'Content-Type': 'application/json'
        },
        data: {
            userName: "Chandra",
            role: "Senior SDET",
        }
    }).then(response => {
        expect(response.status()).toBe(201);
        return response.json();
    }).then(data => {
        expect.soft(data).toHaveProperty('id');
        expect.soft(data.userName).toBe("Chandra");
        expect.soft(data.role).toBe("Senior SDET");
    });
})



test("Schema Validation", async ({request}) => {

  const userSchema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.string().email()
  })

  const resp = await request.get("")
  const body = await resp.json();

  const parse = userSchema.safeParse(body);
  expect.soft(parse.success).toBe(true);


})


test('Basic Auth with environment variables', async ({ request }) => {
  const username = API_USERNAME;
  const password = API_PASSWORD;
  const encoded = Buffer.from(`${username}:${password}`).toString('base64');

  const response = await request.get('https://api.example.com/secure-data', {
    headers: {
      Authorization: `Basic ${encoded}`
    }
  });

  expect(response.status()).toBe(200);
});


test('OAuth with environment variables', async ({ request }) => {
  const token = process.env.OAUTH_TOKEN; // Load from env for security

  const response = await request.get('https://api.example.com/secure-data', {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  expect(response.status()).toBe(200);
  const data = await response.json();
  console.log(data);
});



test("Handle Dynamic API Data", async ({ request }) => {
    const res = await request.get('/users');
    const userData = await res.json();
    const userId = userData[0].id;

    const res2 = await request.get(`/users/${userId}`);
    expect(res2.ok()).toBeTruthy();
})  


test("Handle Dynamic API Data with Promise Chaining", async ({ request }) => {
    await request.get('/users')
        .then(response => response.json())
        .then(userData => {
            const userId = userData[0].id;
            return request.get(`/users/${userId}`);
        })
        .then(response => {
            expect(response.ok()).toBeTruthy();
        });
})


test("Handle Token Sharing and API Response Chaining", async ({ request }) => {
    const loginRes = await request.post('/login', { data: loginPayload });
    const token = (await loginRes.json()).token;

    const orderRes = await request.post('/orders', {
      data: orderPayload,
      headers: { Authorization: `Bearer ${token}` }
    });
    expect(orderRes.status()).toBe(201);
})


test("Response Time Test", async() =>{
  const start = Date.now()
  const resp = await request.get("/users")
  const responseTime = Date.now() - start;
  expect.soft(responseTime).toBeLessThan(2000); // Check if response time is less than 2 seconds
})


test("Multipart Request1", async(request)=>{

  const file = fs.readFileSync('path/to/file.png');

  const formData = new FormData();
  formData.append('file', file);
  formData.append('name', 'Chandra');

  const response = await request.post('/users/upload', {
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('success', true);
})


test("Multipart Request2", async(request)=>{


  const file = fs.readFileSync('path/to/file.png');

  const response = await request.post('/users/upload', {
    multipart: {
      file: {
        name: 'file.png',
        mimeType: 'image/png',
        buffer: file

      },
      name : "Chandra"
    },
    //not needed  - will be set automatically
    headers: {
      'Content-Type': 'multipart/form-data',
       Authorization : `Bearer ${process.env.OAUTH_TOKEN}` 
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('success', true);
})


test('401 Unauthorized', async ({ request }) => {
  const response = await request.post('/users', {
    data: {
      name: 'Chandra'
    }
  });

  expect(response.status()).toBe(401);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Unauthorized');
  expect(body).toHaveProperty('message', 'Authentication failed');
});

test('400 Bad Request - Missing Parameters', async ({ request }) => {
  const response = await request.post('/users', {
    data: {
      name: 'Chandra' // Missing 'email'
    }
  });

  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Bad Request');
  expect(body).toHaveProperty('message', 'Missing required field: email');
});

test('403 Forbidden', async ({ request }) => {
  const response = await request.post('/admin/users', {
    headers: {
      Authorization: 'Bearer valid-but-insufficient-token'
    },
    data: {
      name: 'Chandra',
      email: 'chandra@example.com'
    }
  });

  expect(response.status()).toBe(403);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Forbidden');
  expect(body).toHaveProperty('message', 'You do not have permission to perform this action');
});

test('409 Conflict - Duplicate Email', async ({ request }) => {
  const response = await request.post('/users', {
    data: {
      name: 'Chandra',
      email: 'chandra@example.com' // Assume this email already exists
    }
  });

  expect(response.status()).toBe(409);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Conflict');
  expect(body).toHaveProperty('message', 'User with this email already exists');
});

test('422 Unprocessable Entity - Invalid Email Format', async ({ request }) => {
  const response = await request.post('/users', {
    data: {
      name: 'Chandra',
      email: 'not-an-email'
    }
  });

  expect(response.status()).toBe(422);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Unprocessable Entity');
  expect(body).toHaveProperty('message', 'Invalid email format');
});

test('500 Internal Server Error', async ({ request }) => {
  const response = await request.post('/users/crash', {
    data: {
      name: 'Chandra',
      email: 'chandra@example.com'
    }
  });

  expect(response.status()).toBe(500);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Internal Server Error');
  expect(body).toHaveProperty('message', 'An unexpected error occurred');
});

test('404 Not Found', async ({ request }) => {
  const response = await request.post('/users/unknown-endpoint', {
    data: {
      name: 'Chandra',
      email: 'chandra@example.com'
    }
  });

  expect(response.status()).toBe(404);
  const body = await response.json();
  expect(body).toHaveProperty('error', 'Not Found');
  expect(body).toHaveProperty('message', 'The requested resource was not found');
});

test('405 for unsupported method', async ({request}) => {
  const response = await request.post('/read-only-endpoint', {
    data: {
      name: 'Chandra',
      email: ''
    }
  });
  expect(response.status()).toBe(405);
  const body = await response.text();
  expect(body).toContain('Method Not Allowed');
});


//test to use options method and verify allowed methods assuming the given URL suppots only GET

test('OPTIONS Method Test', async ({ request }) => {
  const response = await request.fetch('/users', {
    method: 'OPTIONS'
  });

  expect(response.status()).toBe(204); // or 200 depending on server
  const allowedMethods = response.headers()['allow'];
  expect(allowedMethods).toContain('GET');
  expect(allowedMethods).not.toContain('POST');
});



//Data-driven test
const userData = [
  {
    name: 'krishna',
    email: 'krishna@gmail.com'
  },
  {
    name: 'radha',
    email: 'radha@gmail.com'
  }
]

userData.formEach(user => {
  test(`Data Driven test - Create user: ${user.name}`, async ({ request }) => {
    const response = await request.post('/users', {
      data: user
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.name).toBe(user.name);
    expect(body.email).toBe(user.email);
  });
});



test("Handle Token Expiration", async()=>{
   let res = await request.get(url, { headers: { Authorization: `Bearer ${token}` } });
  if (res.status() === 401) {
    token = await getRefreshedToken(); //create 
    res = await request.get(url, { headers: { Authorization: `Bearer ${token}` } });
  }
})


test("Mock API", async({page}) =>{
  
  await page.route('**/users', route => {
    const mockResponse = {
      id: 1,
      name: 'Mock User',
      email: ''
    }
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockResponse)
    });
  });

})
