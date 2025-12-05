const { OAuth2Client } = require('google-auth-library');

let client;

const getClient = () => {
  if (!client) {
    client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  }
  return client;
};

const verifyGoogleToken = async (credential) => {
  const oauthClient = getClient();
  const ticket = await oauthClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  return ticket.getPayload();
};

module.exports = { verifyGoogleToken };

