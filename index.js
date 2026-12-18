

import { forward } from "@ngrok/ngrok";

async function forwardToApp() {
  const forwarder = await forward({
    addr: "localhost:3000",
    authtoken_from_env: true,
    domain: process.env.NEXTAUTH_URL,
  });
  console.log(`Available at: ${forwarder.url()}`);
}

forwardToApp();