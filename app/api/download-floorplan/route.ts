import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';
import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

async function appendToGoogleSheet(lead: any) {
  try {
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: privateKey,
      },
      scopes: SCOPES,
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    const values = [
      [
        new Date().toISOString(),
        lead.name,
        lead.phone,
        lead.email || '',
        lead.budget || '',
        lead.configuration || '',
        lead.buyingTimeline || '',
        lead.utm_source || '',
        lead.utm_campaign || '',
        'download-floorplan',
      ],
    ];

    const resource = { values };

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'A:J',
      valueInputOption: 'RAW',
      requestBody: resource,
    });
  } catch (error) {
    console.error('Google Sheets error:', error);
  }
}

async function sendEmailNotification(lead: any) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: `Floor Plan Download: ${lead.name}`,
      html: `
        <h2>Floor Plan Download Request Received</h2>
        <p><strong>Name:</strong> ${lead.name}</p>
        <p><strong>Phone:</strong> ${lead.phone}</p>
        <p><strong>Email:</strong> ${lead.email || 'N/A'}</p>
        <p><strong>Budget:</strong> ${lead.budget || 'N/A'}</p>
        <p><strong>Configuration:</strong> ${lead.configuration || 'N/A'}</p>
        <p><strong>Timeline:</strong> ${lead.buyingTimeline || 'N/A'}</p>
        <p><strong>Type:</strong> Floor Plan Download</p>
        <p><strong>UTM Source:</strong> ${lead.utm_source || 'N/A'}</p>
        <p><strong>UTM Campaign:</strong> ${lead.utm_campaign || 'N/A'}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email error:', error);
  }
}

export async function POST(request: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    const lead = await request.json();
    lead.type = 'download-floorplan';
    
    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: 'Database error' }, { status: 500 });
    }

    await appendToGoogleSheet(lead);
    await sendEmailNotification(lead);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
