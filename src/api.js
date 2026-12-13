const BASE_URL = import.meta.env.VITE_API_URL || '';

// DRF validation errors look like { field: ["message"] }; flatten them into one string.
function describeError(data) {
  if (data?.error) return data.error;
  const messages = Object.entries(data || {}).map(([field, msgs]) => `${field}: ${[].concat(msgs).join(' ')}`);
  return messages.join(' · ') || 'Something went wrong. Please try again.';
}

export async function planTrip(payload) {
  let response;
  try {
    response = await fetch(`${BASE_URL}/api/plan/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(describeError(data));
  return data;
}

/** Location suggestions for the autocomplete dropdown. `signal` lets callers cancel stale requests. */
export async function suggestLocations(query, signal) {
  const response = await fetch(`${BASE_URL}/api/geocode/?q=${encodeURIComponent(query)}`, { signal });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(describeError(data));
  return data.results;
}
