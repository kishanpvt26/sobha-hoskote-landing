import { Lead } from '@/types';

export async function submitLead(lead: Lead): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
    });

    if (!response.ok) {
      throw new Error('Failed to submit lead');
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function bookSiteVisit(lead: Lead): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const response = await fetch('/api/book-site-visit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
    });

    if (!response.ok) {
      throw new Error('Failed to book site visit');
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function downloadBrochure(lead: Lead): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const response = await fetch('/api/download-brochure', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
    });

    if (!response.ok) {
      throw new Error('Failed to download brochure');
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function downloadFloorPlan(lead: Lead): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const response = await fetch('/api/download-floorplan', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead),
    });

    if (!response.ok) {
      throw new Error('Failed to download floor plan');
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
