export const env = {
  get resendApiKey(): string {
    return process.env.RESEND_API_KEY || "";
  },
  get contactEmail(): string {
    return process.env.CONTACT_EMAIL || "digvijayvaghelaa04@gmail.com";
  },
};
