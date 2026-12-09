import { environment } from '../config/environment';
import { newUserData, updatedUserData } from '../api-test-data/UserData';
import Ajv from 'ajv';
import { userSchema } from '../schemas/userSchema';
import { test, expect } from '../fixtures/test-fixtures';

test('GET API - Verify user details', async ({ request }) => {

    const response = await request.get(
        `${environment.apiBaseUrl}/users/1`
    );

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Leanne Graham');

});

test('POST API - Create a new user', async ({ request }) => {

    const response = await request.post(`${environment.apiBaseUrl}/users`, {
        data: newUserData
    });

    console.log('POST Status Code:', response.status());

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.name).toBe(newUserData.name);
    expect(responseBody.username).toBe(newUserData.username);
    expect(responseBody.email).toBe(newUserData.email);

});

test('PUT API - Update an existing user', async ({ request }) => {

    const response = await request.put(`${environment.apiBaseUrl}/users/1`, {
        data: updatedUserData
    });

    console.log('PUT Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.name).toBe(updatedUserData.name);
    expect(responseBody.username).toBe(updatedUserData.username);
    expect(responseBody.email).toBe(updatedUserData.email);

});

test('PATCH API - Update only email', async ({ request }) => {

    const response = await request.patch(
        `${environment.apiBaseUrl}/users/1`,
        {
            data: {
                email: 'newemail@example.com'
            }
        }
    );

    console.log('PATCH Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.email).toBe('newemail@example.com');

});

test('DELETE API - Delete a user', async ({ request }) => {

    const response = await request.delete(
        `${environment.apiBaseUrl}/users/1`
    );

    console.log('DELETE Status Code:', response.status());

    expect(response.status()).toBe(200);

});

test('GET API - Verify non-existing user', async ({ request }) => {

    const response = await request.get(
        `${environment.apiBaseUrl}/users/9999`
    );

    console.log('Negative API Status:', response.status());

    expect(response.status()).toBe(404);

});

test('GET API - Validate response headers', async ({ request }) => {

    const response = await request.get(
        `${environment.apiBaseUrl}/users/1`
    );

    const headers = response.headers();

    console.log('Content Type:', headers['content-type']);

    expect(headers['content-type']).toContain('application/json');

});

test('GET API - Validate response body fields', async ({ request }) => {

    const response = await request.get(
        `${environment.apiBaseUrl}/users/1`
    );

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('name');
    expect(responseBody).toHaveProperty('email');
    expect(responseBody).toHaveProperty('address');

    expect(responseBody.id).toBe(1);
    expect(responseBody.email).toBe('Sincere@april.biz');

});

test('GET API - Validate JSON schema', async ({ request }) => {

    const response = await request.get(
        `${environment.apiBaseUrl}/users/1`
    );

    const responseBody = await response.json();

    const ajv = new Ajv();

    const validate = ajv.compile(userSchema);

    const isValid = validate(responseBody);

    console.log('Schema Validation:', isValid);

    expect(isValid).toBe(true);

});

test('API Chaining - Get user and retrieve their posts', async ({ request }) => {

    const userResponse = await request.get(
        `${environment.apiBaseUrl}/users/1`
    );

    expect(userResponse.status()).toBe(200);

    const userData = await userResponse.json();
    const userId = userData.id;

    console.log('User ID:', userId);

    const postsResponse = await request.get(
        `${environment.apiBaseUrl}/posts?userId=${userId}`
    );

    console.log('Posts Status:', postsResponse.status());

    expect(postsResponse.status()).toBe(200);

    const postsData = await postsResponse.json();

    expect(postsData.length).toBeGreaterThan(0);
    expect(postsData[0].userId).toBe(userId);

});

test('API - Verify Bearer Token header', async ({ request }) => {

    const response = await request.get(
        `${environment.authBaseUrl}/bearer`,
        {
            headers: {
                Authorization: 'Bearer myTestToken123'
            }
        }
    );

    console.log('Authentication Status:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.authenticated).toBe(true);
    expect(responseBody.token).toBe('myTestToken123');

});

test('API - Verify request without Bearer Token', async ({ request }) => {

    const response = await request.get(
        `${environment.authBaseUrl}/bearer`
    );

    console.log('Authentication Status:', response.status());

    expect(response.status()).toBe(401);

});

test('GET API - Using reusable ApiUtils', async ({ apiUtils }) => {

    const response = await apiUtils.get(
        `${environment.apiBaseUrl}/users/1`
    );

    console.log('Status Code:', response.status());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);

});
