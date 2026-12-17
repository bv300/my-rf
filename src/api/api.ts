export interface ContactPayload {
  name: string;
  mobile: string;
  email: string;
  message: string;
}

export async function sendContact(data: ContactPayload): Promise<unknown> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.raihsuite.com/v1";
  const tenantId = Number(process.env.NEXT_PUBLIC_TENANT_ID ?? "8");

  const response = await fetch(`${baseUrl}/crm/enquiries/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      tenant: tenantId,
    }),
  });

  if (!response.ok) {
    let errorMessage = `Server error (${response.status})`;

    try {
      const errorBody = await response.json();
      errorMessage =
        errorBody.message ||
        errorBody.detail ||
        errorMessage;
    } catch {
      // ignore JSON parse error
    }

    throw new Error(errorMessage);
  }

  return response.json();
}