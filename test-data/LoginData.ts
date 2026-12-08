

export const loginTestData = [
    {
        scenario: 'Valid login',
        username: 'tomsmith',
        password: 'SuperSecretPassword!',
        expectedMessage: 'Secure Area'
    },
    {
        scenario: 'Invalid username',
        username: 'wronguser',
        password: 'wrongpassword',
        expectedMessage: 'Your username is invalid!'
    },
    {
        scenario: 'Invalid password',
        username: 'tomsmith',
        password: 'wrongpassword',
        expectedMessage: 'Your password is invalid!'
    }
];
