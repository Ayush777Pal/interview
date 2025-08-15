import Vapi from "@vapi-ai/web"

export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);

// create workflows on vapi ai and it will be also used by gemni api