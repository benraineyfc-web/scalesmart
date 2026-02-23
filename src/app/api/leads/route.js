import { neon } from '@neondatabase/serverless';

export async function POST(request) {
  try {
    const data = await request.json();
    const sql = neon(process.env.DATABASE_URL);

    await sql`
      INSERT INTO leads (
        business_name, business_type, business_url,
        frustration, frustration_text, time_wasted,
        contact_name, contact_email, contact_phone
      ) VALUES (
        ${data.businessName || ''},
        ${data.businessType || ''},
        ${data.businessUrl || ''},
        ${data.frustration || ''},
        ${data.frustrationText || ''},
        ${data.timeWasted || ''},
        ${data.contactName || ''},
        ${data.contactEmail || ''},
        ${data.contactPhone || ''}
      )
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error('Lead capture error:', error);
    return Response.json({ error: 'Failed to save lead' }, { status: 500 });
  }
}
