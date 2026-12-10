const environments = {
    QA: {
        apiBaseUrl: 'https://jsonplaceholder.typicode.com',
        authBaseUrl: 'https://httpbin.org'
    },

    UAT: {
        apiBaseUrl: 'https://jsonplaceholder.typicode.com',
        authBaseUrl: 'https://httpbin.org'
    }
};

const selectedEnvironment = process.env.TEST_ENV || 'QA';
if (!(selectedEnvironment in environments)) {
    throw new Error(`Invalid environment: ${selectedEnvironment}. Use QA or UAT.`);
}

export const environment = environments[
    selectedEnvironment as keyof typeof environments
];