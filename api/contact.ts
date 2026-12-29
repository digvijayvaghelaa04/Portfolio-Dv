import { handleContactRequest } from "./_lib/controllers/contactController.js";

export default async function handler(req: any, res: any) {
  return handleContactRequest(req, res);
}
