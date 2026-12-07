import { z } from 'zod';
import { API_BASE_URL, WAITLIST_WEBHOOK_URL } from '../config/env';

export const STREAMS = [
  'Physical Science',
  'Biological Science',
  'Commerce',
  'Arts',
  'Technology',
  'Other',
];

// Block common disposable/throwaway providers. Conservative list to avoid false positives.
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  '10minutemail.com',
  'guerrillamail.com',
  'guerrillamail.net',
  'throwaway.email',
  'yopmail.com',
  'sharklasers.com',
  'trashmail.com',
  'getairmail.com',
  'mintemail.com',
  'dispostable.com',
  'emailondeck.com',
  'maildrop.cc',
  'fakeinbox.com',
  'mailnesia.com',
  'spam4.me',
  'tempmailaddress.com',
  'mohmal.com',
  'mailcatch.com',
]);

// Reject role-based local parts — real students never sign up with these.
const ROLE_LOCAL_PARTS = new Set([
  'admin',
  'administrator',
  'postmaster',
  'webmaster',
  'hostmaster',
  'abuse',
  'no-reply',
  'noreply',
  'donotreply',
  'do-not-reply',
  'notifications',
  'mailer-daemon',
  'root',
  'support',
  'info',
  'contact',
  'sales',
  'marketing',
  'help',
  'office',
]);

export const WaitlistSchema = z.object({
  name: z.string().trim().min(1, 'Please tell us your name.').max(120),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(254, 'That email is too long.')
    .refine(
      (e) => {
        const [local] = e.split('@');
        return local !== undefined && local.length >= 2;
      },
      { message: 'Please use your real email address.' },
    )
    .refine(
      (e) => {
        const [local, domain] = e.split('@');
        return local !== undefined && domain !== undefined && domain.length >= 4;
      },
      { message: 'Please enter a valid email address.' },
    )
    .refine(
      (e) => {
        const local = e.split('@')[0];
        return !!local && !ROLE_LOCAL_PARTS.has(local);
      },
      { message: 'Please use a personal email, not a role address.' },
    )
    .refine(
      (e) => {
        const domain = e.split('@')[1];
        return !!domain && !DISPOSABLE_DOMAINS.has(domain);
      },
      { message: 'Disposable email addresses are not allowed. Please use a real email.' },
    )
    .refine(
      (e) => {
        const local = e.split('@')[0];
        return !!local && !/^[._-]/.test(local) && !/[._-]$/.test(local);
      },
      { message: 'Email cannot start or end with . _ or -' },
    )
    .refine(
      (e) => {
        const local = e.split('@')[0];
        return !!local && !/\.\./.test(local);
      },
      { message: 'Email cannot contain consecutive dots.' },
    ),
  phone: z.string().trim().optional(),
  stream: z.string().trim().optional(),
  alStream: z.string().optional(),
  selectedFeatures: z.array(z.string()).optional(),
  obstacleCategory: z.string().trim().optional(),
  obstacleDetail: z.string().trim().optional(),
  dreamFeature: z.string().trim().optional(),
  collaborationTags: z.array(z.string()).optional(),
  collaborationFeedback: z.string().trim().optional(),
});

export async function submitWaitlist(surveyData) {
  const payload = {
    name: surveyData.name,
    email: surveyData.email,
    phone: surveyData.phone,
    alStream: surveyData.stream || 'Physical Science',
    stream: surveyData.stream || 'Physical Science',
    selectedFeatures: surveyData.features || [],
    obstacleCategory: surveyData.obstacleCategory || '',
    obstacleDetail: surveyData.obstacleDetail || '',
    dreamFeature: surveyData.dreamFeature || '',
    collaborationTags: surveyData.collaborationTags || [],
    collaborationFeedback: surveyData.collaborationFeedback || '',
    source: 'landing-v2',
    createdAt: new Date().toISOString(),
  };

  const webhookUrl = WAITLIST_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return { ok: res.ok };
    } catch (e) {
      console.warn('[waitlist] Webhook error:', e);
    }
  }

  // Fallback to backend API if available
  const apiUrl = API_BASE_URL;
  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/waitlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return { ok: true };
    } catch (e) {
      console.warn('[waitlist] API fallback warning:', e);
    }
  }

  return { ok: true };
}

