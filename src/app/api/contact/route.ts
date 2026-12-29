import { NextResponse } from 'next/server';
import {
  sendEmail,
  getFromHeader,
  getAdminContactEmailHtml,
  getContactAutoReplyHtml,
} from '@/lib/email';
import { revalidatePath } from 'next/cache';
import ContactQuery from '@/models/ContactQuery';
import axios from 'axios';
import { extractClientIp, verifyTurnstileToken } from '@/lib/turnstile';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;
    const turnstileToken = body.turnstileToken ?? body['cf-turnstile-response'];

    // Basic validation
    if (!name || !email || !message || !subject || !phone) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      );
    }

    // Verify Cloudflare Turnstile token before saving or sending emails
    const verification = await verifyTurnstileToken(
      turnstileToken,
      extractClientIp(request.headers)
    );
    if (!verification.success) {
      return NextResponse.json(
        { error: verification.error || 'Security verification failed.' },
        { status: 400 }
      );
    }

    // 1. Save to Database first
    try {
      await ContactQuery.create({
        name,
        email,
        phone,
        subject,
        message,
        status: 'NEW'
      });

      if (process.env.CRM_API_URL) {
        await axios.post(process.env.CRM_API_URL, {
          name,
          email,
          phone,
          subject,
          message,
          status: 'NEW'
        },{
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.CRM_API_KEY}`,
          },
          timeout: 5000,
        });
      } else {
        console.warn('CRM_API_URL is not configured — CRM post skipped.');
      }

      // Invalidate admin contact cache so new submission appears immediately
      revalidatePath('/admin/contact');
    } catch (dbError) {
      console.error('Database Error:', dbError);
    }

    // 2. Build mail payloads using templates from email utility
    const adminMailHtml = getAdminContactEmailHtml({ name, email, phone, subject, message });
    const autoReplyHtml = getContactAutoReplyHtml({ name, subject, message });

    const adminSubject = `New Contact Form Submission: ${subject || 'General Inquiry'}`;
    const adminText = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`;

    const replySubject = 'Enquiry Received - Flymedia Technology';
    const replyText = `Hi ${name}, we have received your enquiry and our team will contact you shortly.`;

    // 3. Send emails and await delivery so SMTP failures are logged and surfaced
    const adminEmailTo =
      process.env.ADMIN_EMAIL?.trim() || 'anujguptaflymedia@gmail.com';

    const [adminResult, autoReplyResult] = await Promise.allSettled([
      sendEmail({
        to: adminEmailTo,
        subject: adminSubject,
        text: adminText,
        html: adminMailHtml,
        from: getFromHeader('Contact Form'),
        replyTo: email,
      }),
      sendEmail({
        to: email,
        subject: replySubject,
        text: replyText,
        html: autoReplyHtml,
        from: getFromHeader('Flymedia Technology'),
      }),
    ]);

    if (autoReplyResult.status === 'rejected') {
      console.error('Auto-reply email error:', autoReplyResult.reason);
    }

    if (adminResult.status === 'rejected') {
      console.error('Admin email error:', adminResult.reason);
      return NextResponse.json(
        {
          error:
            'Your enquiry was saved, but the notification email could not be sent. Please try again or call us directly.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Thank you for your message. We will get back to you soon!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}
