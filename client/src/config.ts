/**
 * Application Configuration
 * 
 * Keys are loaded from environment variables (VITE_* prefix).
 * To configure for production:
 * 1. Set these in your hosting platform's environment variables
 * 2. Or create a .env file in the project root with VITE_ prefixed keys
 * 
 * EmailJS Setup:
 *   - Sign up at https://www.emailjs.com
 *   - Create an email service (Gmail, Outlook, or custom SMTP)
 *   - Create a template with variables: {{from_name}}, {{from_email}}, {{phone}},
 *     {{company}}, {{service_type}}, {{contact_method}}, {{message}}, {{has_attachment}}
 *   - Copy your Service ID, Template ID, and Public Key below
 * 
 * reCAPTCHA v3 Setup:
 *   - Register at https://www.google.com/recaptcha/admin
 *   - Choose reCAPTCHA v3
 *   - Add your domain(s)
 *   - Copy the Site Key below
 */

export const config = {
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_kinnex",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_contact",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
  },
  recaptcha: {
    siteKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI",
  },
  calendly: {
    username: import.meta.env.VITE_CALENDLY_USERNAME || "kinnex-it-group",
    eventSlug: import.meta.env.VITE_CALENDLY_EVENT || "30min-discovery",
  },
  tawkto: {
    // Get these from your Tawk.to dashboard → Administration → Chat Widget
    // The embed URL format is: https://embed.tawk.to/{propertyId}/{widgetId}
    propertyId: import.meta.env.VITE_TAWKTO_PROPERTY_ID || "YOUR_PROPERTY_ID",
    widgetId: import.meta.env.VITE_TAWKTO_WIDGET_ID || "YOUR_WIDGET_ID",
  },
} as const;
