const jwt = require('jsonwebtoken');

exports.handler = async (event) => {
    // Basic hardcoded auth for demonstration
    // In production, connect to a DB or Cognito
    const body = JSON.parse(event.body);
    const { username, password } = body;

    // Hardcoded credentials for demo: admin / password
    if (username === 'admin' && password === 'password') {
        // NOTE: Ensure JWT_SECRET matches backend if validating signature there, 
        // or just trust the lambda response in this simple architecture.
        const token = jwt.sign({ username }, 'supersecretkey123', { expiresIn: '1h' });
        
        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "OPTIONS,POST"
            },
            body: JSON.stringify({ token, user: { username } })
        };
    }

    return {
        statusCode: 401,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "OPTIONS,POST"
        },
        body: JSON.stringify({ message: 'Invalid credentials' })
    };
};
