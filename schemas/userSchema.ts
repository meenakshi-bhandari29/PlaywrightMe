
export const userSchema = {
    type: 'object',
    properties: {
        id: { type: 'number' },
        name: { type: 'string' },
        username: { type: 'string' },
        email: { type: 'string' },
        address: { type: 'object' }
    },
    required: ['id', 'name', 'username', 'email', 'address']
};
