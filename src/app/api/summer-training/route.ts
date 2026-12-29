import { NextResponse } from 'next/server';
import {
  sendEmail,
  getFromHeader,
  getAdminSummerTrainingHtml,
  getSummerTrainingAutoReplyHtml,
} from '@/lib/email';
import { revalidatePath } from 'next/cache';
import ContactQuery from '@/models/ContactQuery';
import { extractClientIp, verifyTurnstileToken } from '@/lib/turnstile';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, college, mode, course, message } = body;
    const turnstileToken = body.turnstileToken ?? body['cf-turnstile-response'];

    if (!name || !email || !phone || !mode || !course) {
      return NextResponse.json(
        { error: 'Required fields are missing.' },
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

    const subject = `Summer Training Application - ${course}`;
    const dbMessage = `Mode: ${mode}\nCourse: ${course}\nCollege/University: ${college || 'N/A'}\n\nAdditional Details:\n${message || 'N/A'}`;

    // 1. Save to Database
    try {
      await ContactQuery.create({
        name,
        email,
        phone,
        subject,
        message: dbMessage,
        status: 'NEW'
      });
      revalidatePath('/admin/contact');
    } catch (dbError) {
      console.error('Database Error:', dbError);
    }

    // 2. Build mail payloads using templates from email utility
    const adminMailHtml = getAdminSummerTrainingHtml({ name, email, phone, college, mode, course, message });
    const autoReplyHtml = getSummerTrainingAutoReplyHtml({ name, course, mode });

    const adminSubject = `New Summer Training Application: ${name} (${course})`;
    const adminText = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCollege: ${college || 'N/A'}\nMode: ${mode}\nCourse: ${course}\n\nMessage:\n${message || 'N/A'}`;

    const replySubject = 'Application Received - Flymedia Summer Training';
    const replyText = `Hi ${name}, we have received your application for Summer Training in ${course}. Our team will contact you shortly.`;

    // 3. Send emails and await delivery so SMTP failures are logged and surfaced
    const adminEmailTo =
      process.env.ADMIN_EMAIL?.trim() || 'anujguptaflymedia@gmail.com';

    const [adminResult, autoReplyResult] = await Promise.allSettled([
      sendEmail({
        to: adminEmailTo,
        subject: adminSubject,
        text: adminText,
        html: adminMailHtml,
        from: getFromHeader('Summer Training Form'),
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
            'Your application was saved, but the notification email could not be sent. Please try again or call us directly.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Application submitted successfully! We will get back to you soon.' },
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
