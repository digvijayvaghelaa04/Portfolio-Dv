export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

function getContactEndpoint(): string {
  const configured = import.meta.env.VITE_CONTACT_API_URL?.trim();
  return configured || "/api/contact";
}

export async function submitContactForm(
  formData: ContactFormPayload
): Promise<{ message: string }> {
  const response = await fetch(getContactEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(formData),
  });

  // Static hosting without an attached serverless route returns HTML (index.html rewrite).
  const contentType = response.headers.get("content-type");
  let data: { message?: string };

  if (contentType && contentType.includes("application/json")) {
    data = await response.json();
  } else {
    throw new Error(
      "Contact API endpoint is not configured for this host yet. Please use direct email or social channels above."
    );
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return { message: data.message || "Email sent successfully!" };
}
