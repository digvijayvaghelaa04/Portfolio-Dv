export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export async function submitContactForm(
  formData: ContactFormPayload
): Promise<{ message: string }> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(formData),
  });

  const contentType = response.headers.get("content-type");
  let data: { message?: string };

  if (contentType && contentType.includes("application/json")) {
    data = await response.json();
  } else {
    throw new Error(
      "Contact API endpoint is currently unavailable. Please email digvijayvaghelaa04@gmail.com directly."
    );
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return { message: data.message || "Email sent successfully!" };
}
