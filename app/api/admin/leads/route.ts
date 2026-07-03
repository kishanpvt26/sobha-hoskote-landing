import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
    
    // If Supabase credentials aren't set, return sample data for testing
    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json([
        {
          id: '1',
          created_at: new Date().toISOString(),
          name: 'Sample Lead 1',
          phone: '+919999999999',
          email: 'sample1@example.com',
          type: 'lead'
        },
        {
          id: '2',
          created_at: new Date(Date.now() - 3600000).toISOString(),
          name: 'Sample Lead 2',
          phone: '+918888888888',
          email: 'sample2@example.com',
          type: 'book-site-visit'
        }
      ]);
    }
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
