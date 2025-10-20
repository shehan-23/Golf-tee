import { fetchWithTimeout } from './api';

// Create a booking
export async function createBooking(bookingData: any, token: string) {
  try {
    const response = await fetchWithTimeout('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`, // use the logged-in user's token
      },
      body: JSON.stringify(bookingData),
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('Booking JSON parse error:', err);
      return { error: 'Invalid server response' };
    }

    if (response.ok) return data;
    else return { error: data.error || 'Booking failed' };
  } catch (err) {
    console.error('Booking API error:', err);
    return { error: 'Network error' };
  }
}

// Get user's bookings
export async function getBookings(token: string) {
  try {
    const response = await fetchWithTimeout('/api/bookings', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('Get bookings JSON parse error:', err);
      return { error: 'Invalid server response' };
    }

    if (response.ok) return data;
    else return { error: data.error || 'Failed to fetch bookings' };
  } catch (err) {
    console.error('Get bookings API error:', err);
    return { error: 'Network error' };
  }
}

// Cancel a booking
export async function cancelBooking(bookingId: string, token: string) {
  try {
    const response = await fetchWithTimeout(`/api/bookings/cancel/${bookingId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('Cancel booking JSON parse error:', err);
      return { error: 'Invalid server response' };
    }

    if (response.ok) return data;
    else return { error: data.error || 'Failed to cancel booking' };
  } catch (err) {
    console.error('Cancel booking API error:', err);
    return { error: 'Network error' };
  }
}
