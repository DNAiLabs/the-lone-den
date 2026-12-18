/**
 * Waitlist + seller application submissions.
 *
 * Primary: Netlify Forms (free). The matching static form definitions live in
 * index.html (form names "waitlist" and "seller-application"); field names here
 * must stay in sync with those. Submissions show up in the Netlify dashboard
 * under Forms, and email notifications can be turned on there.
 *
 * Fallback: every submission is also saved to localStorage, so nothing is lost
 * in local dev or if the network request fails.
 */

export type SellerApplication = {
  name: string;
  email: string;
  brand: string;
  link: string;
  gearType: string;
  dropVolume: string;
};

function push(key: string, value: unknown) {
  try {
    const prev = JSON.parse(localStorage.getItem(key) || "[]");
    prev.push({ ...(value as object), created_at: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(prev));
  } catch {
    /* storage unavailable — fail silently */
  }
}

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k] ?? "")}`)
    .join("&");
}

/** POST to Netlify Forms. Resolves true when Netlify accepted the submission. */
async function postNetlify(formName: string, fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": formName, ...fields }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function submitWaitlist(email: string, interest = "") {
  push("den_waitlist", { email, interest });
  return postNetlify("waitlist", { email, interest });
}

export async function submitSellerApplication(app: SellerApplication) {
  push("den_seller_applications", app);
  return postNetlify("seller-application", { ...app });
}
