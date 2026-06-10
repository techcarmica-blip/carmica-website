// Run once: node gsc-auth-setup.js
import { google } from './node_modules/googleapis/build/src/index.js';
import fs from 'fs';
import http from 'http';
import { parse } from 'url';

const CLIENT_FILE = './gsc-oauth-client.json';
const TOKEN_FILE = './gsc-token.json';

const { client_id, client_secret } = JSON.parse(fs.readFileSync(CLIENT_FILE)).installed;

const oauth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  'http://localhost:3333/callback'
);

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  scope: ['https://www.googleapis.com/auth/webmasters'],
});

console.log('\nOpen this URL in your browser:\n');
console.log(authUrl);
console.log('\nWaiting for callback on http://localhost:3333/callback ...\n');

const server = http.createServer(async (req, res) => {
  const { pathname, query } = parse(req.url, true);
  if (pathname !== '/callback') return;

  const { tokens } = await oauth2Client.getToken(query.code);
  fs.writeFileSync(TOKEN_FILE, JSON.stringify(tokens, null, 2));

  res.end('Auth complete. You can close this tab.');
  console.log('Token saved to', TOKEN_FILE);
  console.log('refresh_token:', tokens.refresh_token);
  server.close();
});

server.listen(3333);
