export const CONTACT_TOPICS = [
  "General question",
  "Event organizer help",
  "Local partnership",
  "Press & media",
  "Merchandise",
  "Event tip",
  "Account support",
  "Billing",
] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];
export type ContactInput = {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
  website: string;
};
