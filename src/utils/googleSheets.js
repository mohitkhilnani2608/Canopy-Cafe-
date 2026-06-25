/**
 * Syncs a reservation to Google Sheets.
 * 
 * If VITE_GOOGLE_SHEETS_WEBAPP_URL is defined, it sends a POST request to it.
 * It also writes to a simulated local spreadsheet database (stored in localStorage) 
 * so that users can instantly preview the synchronization behavior in the Member Portal.
 */

// Helper to get all simulated spreadsheet records
export const getSimulatedSheetRecords = () => {
  try {
    const data = localStorage.getItem('canopy_spreadsheet_sim');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading spreadsheet simulator data', e);
    return [];
  }
};

// Sync reservation function
export const syncReservationToGoogleSheet = async (reservationDetails) => {
  const timestamp = new Date().toLocaleString();
  const record = {
    timestamp,
    name: reservationDetails.name || 'Anonymous Guest',
    email: reservationDetails.email || 'guest@canopy.com',
    zone: reservationDetails.zone || 'Indoor',
    table: reservationDetails.table || 'T-X',
    guests: reservationDetails.guests || '2',
    date: reservationDetails.date || '',
    time: reservationDetails.time || ''
  };

  console.group('%c [Canopy Spreadsheet Sync] ', 'background: #1E3A2F; color: #D4B483; font-weight: bold; padding: 2px 4px; border: 1px solid #D4B483;');
  console.log('Syncing record:', record);

  // 1. Write to local storage spreadsheet simulator
  try {
    const existingRecords = getSimulatedSheetRecords();
    const updatedRecords = [record, ...existingRecords]; // Put newest first
    localStorage.setItem('canopy_spreadsheet_sim', JSON.stringify(updatedRecords));
    console.log('Saved to Local Spreadsheet Simulator successfully.');
  } catch (e) {
    console.error('Failed to write to local simulator:', e);
  }

  // 2. Dispatch to actual Google Apps Script endpoint if configured
  const webappUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBAPP_URL;
  if (webappUrl && webappUrl.trim() !== '') {
    try {
      console.log('Sending payload to Google Webapp:', webappUrl);
      
      // We use mode: 'no-cors' since Google Apps Script redirects (302) to another domain
      // for security, which standard fetch CORS policy blocks unless handled.
      // 'no-cors' allows the request to reach Google and write the data successfully.
      const response = await fetch(webappUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(record)
      });
      
      console.log('Dispatched POST request to Google Apps Script.');
      console.groupEnd();
      return { success: true, mode: 'live', record };
    } catch (error) {
      console.error('Failed to post to Google Apps Script:', error);
      console.groupEnd();
      return { success: false, mode: 'error', error, record };
    }
  } else {
    console.log('%c No VITE_GOOGLE_SHEETS_WEBAPP_URL found in .env. Running in Sandbox / Simulator mode. ', 'color: #D4B483;');
    console.groupEnd();
    return { success: true, mode: 'sandbox', record };
  }
};
