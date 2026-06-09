export const LEAD_INBOX = "rjassociates480@gmail.com";

const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${LEAD_INBOX}`;

export type LeadFormPayload = {
  source: string;
  subject: string;
  fields: Record<string, string>;
};

export async function submitLeadEmail({ source, subject, fields }: LeadFormPayload) {
  const payload = {
    _subject: subject,
    _captcha: "false",
    _template: "table",
    _replyto: fields.email ?? "",
    source,
    ...fields,
  };

  const response = await fetch(FORM_SUBMIT_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Unable to send the message right now.");
  }
}

export function formDataToFields(form: HTMLFormElement) {
  const data = new FormData(form);
  const fields: Record<string, string> = {};

  for (const [key, value] of data.entries()) {
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (trimmed) fields[key] = trimmed;
  }

  return fields;
}
