export type DraftStatus = 'pending' | 'approved' | 'sent';

export interface EmailDraft {
  id: string;
  leadName: string;
  company: string;
  subject: string;
  body: string;
  status: DraftStatus;
}

export const mockDb: { drafts: EmailDraft[] } = {
  drafts: [
    {
      id: "1",
      leadName: "Sarah Connor",
      company: "Cyberdyne Systems",
      subject: "Enhancing your security protocols",
      body: "Hi Sarah,\n\nI noticed Cyberdyne is scaling up its network infrastructure. Our AI-driven security tools can help prevent unauthorized access.\n\nWould you be open to a quick chat next week?",
      status: "pending",
    }
  ]
};