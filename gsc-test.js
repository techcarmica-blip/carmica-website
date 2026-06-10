// node gsc-test.js
import { google } from '/tmp/gsc-node-test/node_modules/googleapis/build/src/index.js';
import fs from 'fs';

const { client_id, client_secret } = JSON.parse(fs.readFileSync('./gsc-oauth-client.json')).installed;
const tokens = JSON.parse(fs.readFileSync('./gsc-token.json'));

const oauth2Client = new google.auth.OAuth2(client_id, client_secret);
oauth2Client.setCredentials(tokens);

async function main() {
  const sc = google.searchconsole({ version: 'v1', auth: oauth2Client });
  const res = await sc.sites.list();
  console.log(JSON.stringify(res.data, null, 2));
}

main().catch(err => console.error('ERROR:', err.message));
