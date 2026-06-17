import { Handler } from '@netlify/functions';
import { db } from '../../src/db';
import { users } from '../../src/db/schema';
import { eq } from 'drizzle-orm';

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { email, password, role } = JSON.parse(event.body || '{}');

    if (!email || !password || !role) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Missing fields' }) };
    }

    // Since this is a prototype, we will just simulate a successful login
    // or look up real data if we have it in neon
    const user = await db.select().from(users).where(eq(users.email, email)).limit(1);

    // Allow pass-through for demo if no DB users exist
    if (user.length === 0 && password === 'admin') {
         return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Login successful (demo)', user: { name: email, role } })
         }
    }

    // In a real app we'd verify passwordHash using bcrypt here
    if (user.length > 0) {
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Login successful', user: { name: user[0].name, role: user[0].role } })
      };
    }

    return {
      statusCode: 401,
      body: JSON.stringify({ message: 'Invalid credentials. For demo, use any username and password "admin"' })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal Server Error' })
    };
  }
};
