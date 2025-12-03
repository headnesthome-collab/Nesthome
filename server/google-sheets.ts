import { google } from 'googleapis';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-sheet',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Google Sheet not connected');
  }
  return accessToken;
}

async function getUncachableGoogleSheetClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.sheets({ version: 'v4', auth: oauth2Client });
}

let spreadsheetId: string | null = null;

async function getOrCreateSpreadsheet() {
  const sheets = await getUncachableGoogleSheetClient();
  
  if (spreadsheetId) {
    return spreadsheetId;
  }

  try {
    const response = await sheets.spreadsheets.create({
      requestBody: {
        properties: {
          title: 'Nesthome Leads'
        },
        sheets: [{
          properties: {
            title: 'Leads',
            gridProperties: {
              rowCount: 1000,
              columnCount: 12
            }
          }
        }]
      }
    });

    spreadsheetId = response.data.spreadsheetId || null;
    
    if (spreadsheetId) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: 'Leads!A1:K1',
        valueInputOption: 'RAW',
        requestBody: {
          values: [['Date', 'Name', 'Mobile', 'City', 'Plot Size', 'Budget', 'Project Type', 'Timeline', 'Notes', 'Status', 'Lead ID']]
        }
      });
      console.log('✅ Created new Nesthome Leads spreadsheet:', spreadsheetId);
    }
    
    return spreadsheetId;
  } catch (error) {
    console.error('Error creating spreadsheet:', error);
    throw error;
  }
}

export interface LeadData {
  id: string;
  name: string;
  mobile: string;
  city: string;
  plotSize: string;
  budget: string;
  projectType: string;
  startMonth: string;
  notes?: string;
  submittedAt: string;
  status: string;
}

export async function syncLeadToGoogleSheets(lead: LeadData): Promise<boolean> {
  try {
    const sheets = await getUncachableGoogleSheetClient();
    const sheetId = await getOrCreateSpreadsheet();
    
    if (!sheetId) {
      throw new Error('Could not get spreadsheet ID');
    }

    const formattedDate = new Date(lead.submittedAt).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'Leads!A:K',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [[
          formattedDate,
          lead.name,
          lead.mobile,
          lead.city,
          lead.plotSize,
          lead.budget,
          lead.projectType,
          lead.startMonth,
          lead.notes || '',
          lead.status,
          lead.id
        ]]
      }
    });

    console.log('✅ Lead synced to Google Sheets:', lead.name);
    return true;
  } catch (error) {
    console.error('Error syncing to Google Sheets:', error);
    return false;
  }
}

export async function getSpreadsheetUrl(): Promise<string | null> {
  try {
    const sheetId = await getOrCreateSpreadsheet();
    if (sheetId) {
      return `https://docs.google.com/spreadsheets/d/${sheetId}`;
    }
    return null;
  } catch (error) {
    console.error('Error getting spreadsheet URL:', error);
    return null;
  }
}
