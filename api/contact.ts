import {
  handleContactRequest,
  type ApiRequest,
  type ApiResponse,
} from "./_lib/controllers/contactController.js";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  return handleContactRequest(req, res);
}
