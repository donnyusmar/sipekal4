import { Handler } from '@netlify/functions';
import { db } from '../../src/db';
import { tickets } from '../../src/db/schema';
import { desc } from 'drizzle-orm';

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const allTickets = await db.select().from(tickets).orderBy(desc(tickets.createdAt));

    const stats = {
      total: allTickets.length,
      menunggu: allTickets.filter(t => t.status === 'Menunggu').length,
      diproses: allTickets.filter(t => t.status === 'Diproses').length,
      selesai: allTickets.filter(t => t.status === 'Selesai').length,
    };

    // For demo purposes, if DB is empty, return dummy data to match UI requirements
    if (allTickets.length === 0) {
        return {
            statusCode: 200,
            body: JSON.stringify({
              stats: { total: 5, menunggu: 2, diproses: 2, selesai: 1 },
              recentReports: [
                { id: 'SPK-2505-001', title: 'AC Ruang Rawat Inap Bocor', location: 'Rawat Inap Lt. 3 - Kamar 301', priority: 'Tinggi', status: 'Menunggu' },
                { id: 'SPK-2505-004', title: 'Tempat Tidur Pasien Rusak', location: 'Rawat Inap Lt. 1 - Kamar 12', priority: 'Darurat', status: 'Menunggu' },
              ]
            })
          };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        stats,
        recentReports: allTickets.slice(0, 5) // Return latest 5
      })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal Server Error' })
    };
  }
};
