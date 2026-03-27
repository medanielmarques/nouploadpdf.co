import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { emailOTP } from "better-auth/plugins"
import { Resend } from "resend"
import { db, schema } from "@/db"
import { getAuthConfig, getResendConfig } from "@/lib/env"

const { baseUrl, secret } = getAuthConfig()
const resendConfig = getResendConfig()
const resend = new Resend(resendConfig.apiKey)

function getOtpSubject(
  type: "change-email" | "email-verification" | "forget-password" | "sign-in",
) {
  if (type === "sign-in") {
    return "Your NoUploadPDF sign-in code"
  }

  if (type === "email-verification") {
    return "Verify your email for NoUploadPDF"
  }

  if (type === "forget-password") {
    return "Your NoUploadPDF password reset code"
  }

  return "Confirm your email change for NoUploadPDF"
}

function getOtpMessage(
  type: "change-email" | "email-verification" | "forget-password" | "sign-in",
) {
  if (type === "sign-in") {
    return "Use this code to sign in to your downloads and billing area."
  }

  if (type === "email-verification") {
    return "Use this code to verify your email address."
  }

  if (type === "forget-password") {
    return "Use this code to reset your password."
  }

  return "Use this code to confirm your email change."
}

export const auth = betterAuth({
  secret,
  baseURL: baseUrl,
  trustedOrigins: [baseUrl],
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  plugins: [
    emailOTP({
      allowedAttempts: 3,
      expiresIn: 300,
      async sendVerificationOTP({ email, otp, type }) {
        const subject = getOtpSubject(type)
        const message = getOtpMessage(type)

        await resend.emails.send({
          from: resendConfig.fromEmail,
          to: email,
          subject,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
              <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: #e8613c;">
                NoUploadPDF
              </p>
              <h1 style="margin: 0 0 12px; font-size: 24px; color: #1a1a1a;">
                Your verification code
              </h1>
              <p style="margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #4b4b4b;">
                ${message}
              </p>
              <div style="margin: 0 0 20px; border: 1px solid #e5e5e3; border-radius: 12px; background: #fafaf9; padding: 18px; text-align: center;">
                <p style="margin: 0; font-size: 32px; font-weight: 700; letter-spacing: 0.3em; color: #1a1a1a;">
                  ${otp}
                </p>
              </div>
              <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #6b6b6b;">
                This code expires in 5 minutes. If you did not request it, you can safely ignore this email.
              </p>
            </div>
          `,
          text: `Your NoUploadPDF code is ${otp}. ${message} This code expires in 5 minutes.`,
        })
      },
    }),
  ],
})
