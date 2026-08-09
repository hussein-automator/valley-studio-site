/**
 * Client-side submission skeleton for the estimate request.
 *
 * No database, no backend tables. Point ESTIMATE_ENDPOINT at a Formspree form
 * ID or a Resend-backed function URL and the payload below posts straight
 * through. Until an endpoint is configured, the payload is logged and the
 * request resolves as a mock success so the UI flow stays testable.
 */

export interface EstimatePayload {
  name: string;
  phone: string;
  email: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  damageType: string;
  description: string;
  photoNames: string[];
  preferredContact: "Phone" | "Email";
  submittedAt: string;
}

/** e.g. "https://formspree.io/f/xxxxxxxx" */
export const ESTIMATE_ENDPOINT = "";

export async function submitEstimate(payload: EstimatePayload): Promise<{ ok: boolean }> {
  if (!ESTIMATE_ENDPOINT) {
    console.info("[estimate] no endpoint configured — payload preview:", payload);
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true };
  }

  const res = await fetch(ESTIMATE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      subject: `Estimate request — ${payload.vehicleYear} ${payload.vehicleMake} ${payload.vehicleModel}`,
      ...payload,
    }),
  });

  return { ok: res.ok };
}
