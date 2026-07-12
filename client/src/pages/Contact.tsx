import { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NetworkPulseBackground } from "@/components/NetworkPulse";
import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle2, AlertCircle, Paperclip, X, FileText, Upload } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { config } from "@/config";
import SEO from "@/components/SEO";

// Extend window for reCAPTCHA
declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  privacy?: string;
}

const MESSAGE_MAX_LENGTH = 500;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = [
  "image/png", "image/jpeg", "image/gif", "image/webp",
  "application/pdf",
  "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain", "text/csv",
];
const ALLOWED_EXTENSIONS = ".png, .jpg, .jpeg, .gif, .webp, .pdf, .doc, .docx, .txt, .csv";

/** Format Australian phone number as user types: 04XX XXX XXX or (0X) XXXX XXXX */
function formatPhoneNumber(value: string): string {
  // Strip everything except digits
  const digits = value.replace(/\D/g, "");

  // Mobile: 04XX XXX XXX
  if (digits.startsWith("04")) {
    if (digits.length <= 4) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 10)}`;
  }

  // Landline: (0X) XXXX XXXX
  if (digits.startsWith("0") && digits.length > 1) {
    const areaCode = digits.slice(0, 2);
    const rest = digits.slice(2);
    if (rest.length <= 4) return `(${areaCode}) ${rest}`;
    return `(${areaCode}) ${rest.slice(0, 4)} ${rest.slice(4, 8)}`;
  }

  // International or other: just return digits with spaces every 3-4
  if (digits.startsWith("+") || value.startsWith("+")) {
    return value; // Let them type freely for international
  }

  return digits;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const messagePlaceholders: Record<string, string> = {
  "": "Tell us about your current IT setup, what's working, what's not, and what you're looking for...",
  "managed-it": "How many staff do you have? What systems are you currently using? Are you looking for full outsourced IT or co-managed support alongside an internal team?",
  "phone-systems": "How many handsets or extensions do you need? Are you migrating from an existing phone system? Do you need remote/mobile workers connected?",
  "network": "What's the size of your premises? How many devices need connectivity? Are you experiencing current WiFi dead spots or speed issues?",
  "cybersecurity": "Have you experienced any security incidents? Do you have compliance requirements (e.g. Essential Eight, ISO 27001)? What's your current security setup?",
  "cloud": "Are you already using Microsoft 365 or considering a migration? How many users? Do you need email, SharePoint, Teams, or the full suite?",
  "backup": "What data and systems need protecting? How much data are we talking about? Do you have a current backup solution or disaster recovery plan?",
  "new-business": "When are you launching? How many staff will you start with? Do you need everything from scratch — laptops, email, phones, internet?",
  "other": "Tell us what you need — no matter how big or small, we're happy to help or point you in the right direction.",
};

export default function Contact() {
  // Load saved draft from localStorage on mount
  const DRAFT_KEY = "kinnex_contact_draft";
  const getInitialFormData = () => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          name: parsed.name || "",
          email: parsed.email || "",
          phone: parsed.phone || "",
          company: parsed.company || "",
          serviceType: parsed.serviceType || "",
          contactMethod: parsed.contactMethod || "email",
          message: parsed.message || "",
        };
      }
    } catch {}
    return { name: "", email: "", phone: "", company: "", serviceType: "", contactMethod: "email", message: "" };
  };

  const [formData, setFormData] = useState(getInitialFormData);
  const [draftRestored, setDraftRestored] = useState(() => {
    try { return !!localStorage.getItem(DRAFT_KEY); } catch { return false; }
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // Auto-save draft to localStorage on form data changes (debounced)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      const hasContent = Object.values(formData).some((v) => v && v !== "email");
      if (hasContent) {
        try { localStorage.setItem(DRAFT_KEY, JSON.stringify(formData)); } catch {}
      }
    }, 800);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [formData]);

  const clearDraft = () => {
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
    setDraftRestored(false);
  };
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [shakeFields, setShakeFields] = useState<Record<string, boolean>>({});
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | undefined>();
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (file.size > MAX_FILE_SIZE) {
      setFileError(`File is too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Maximum size is 5MB.`);
      setAttachedFile(null);
      setFilePreview(null);
      return;
    }
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setFileError(`File type not supported. Allowed: ${ALLOWED_EXTENSIONS}`);
      setAttachedFile(null);
      setFilePreview(null);
      return;
    }
    setFileError(undefined);
    setAttachedFile(file);

    // Generate thumbnail preview for images
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setFilePreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const removeFile = () => {
    setAttachedFile(null);
    setFileError(undefined);
    setFilePreview(null);
  };

  const validateField = useCallback((field: string, value: string, contactMethodOverride?: string): string | undefined => {
    const currentContactMethod = contactMethodOverride ?? formData.contactMethod;
    switch (field) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        return undefined;
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
          return "Please enter a valid email address";
        return undefined;
      case "phone":
        if (currentContactMethod === "phone" && !value.trim())
          return "Phone number is required when phone is your preferred contact method";
        if (value.trim() && !/^[\d\s\+\-\(\)]{8,15}$/.test(value.trim()))
          return "Please enter a valid phone number";
        return undefined;
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 10) return "Please provide a bit more detail (at least 10 characters)";
        return undefined;
      default:
        return undefined;
    }
  }, [formData.contactMethod]);

  const validateAll = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    const fields = ["name", "email", "phone", "message"] as const;

    fields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    if (!privacyConsent) {
      newErrors.privacy = "You must agree to the Privacy Policy to submit";
    }

    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, message: true });
    return Object.keys(newErrors).length === 0;
  }, [formData, validateField, privacyConsent]);

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof typeof formData]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error on change if field was touched
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
    // Re-validate phone when contact method changes
    if (field === "contactMethod" && touched.phone) {
      const phoneError = validateField("phone", formData.phone, value);
      setErrors((prev) => ({ ...prev, phone: phoneError }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateAll()) {
      // Trigger shake animation on invalid required fields
      const invalidFields: Record<string, boolean> = {};
      const fields = ["name", "email", "phone", "message"] as const;
      fields.forEach((field) => {
        const error = validateField(field, formData[field]);
        if (error) invalidFields[field] = true;
      });
      if (!privacyConsent) invalidFields["privacy"] = true;
      setShakeFields(invalidFields);
      toast.error("Please fill in the required fields.");

      // Scroll to first error
      const firstErrorField = fields.find((f) => invalidFields[f]);
      if (firstErrorField) {
        const el = document.getElementById(`field-${firstErrorField}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Remove shake after animation completes
      setTimeout(() => setShakeFields({}), 600);
      return;
    }

    setStatus("submitting");

    // Generate reCAPTCHA v3 token
    let recaptchaToken = "";
    try {
      if (window.grecaptcha) {
        recaptchaToken = await window.grecaptcha.execute(
          config.recaptcha.siteKey,
          { action: "contact_submit" }
        );
      }
    } catch (err) {
      console.warn("reCAPTCHA token generation failed:", err);
    }

    // Send via EmailJS
    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || "Not provided",
        company: formData.company || "Not provided",
        service_type: formData.serviceType || "Not specified",
        contact_method: formData.contactMethod,
        message: formData.message,
        recaptcha_token: recaptchaToken,
        has_attachment: attachedFile ? `Yes - ${attachedFile.name} (${(attachedFile.size / 1024).toFixed(0)} KB)` : "No",
      };

      await emailjs.send(
        config.emailjs.serviceId,
        config.emailjs.templateId,
        templateParams,
        config.emailjs.publicKey
      );

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", company: "", serviceType: "", contactMethod: "email", message: "" });
      setPrivacyConsent(false);
      setAttachedFile(null);
      clearDraft();
      setFileError(undefined);
      setFilePreview(null);
      setTouched({});
      setErrors({});

      // Reset success state after a few seconds
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      toast.error("Something went wrong. Please try again or call us directly.");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const getFieldClasses = (field: string) => {
    const hasError = touched[field] && errors[field as keyof FormErrors];
    const isValid = touched[field] && !errors[field as keyof FormErrors] && formData[field as keyof typeof formData];
    const isShaking = shakeFields[field];
    return `bg-card transition-all duration-200 ${isShaking ? "animate-[shake_0.5s_ease-in-out]" : ""} ${
      hasError
        ? "border-red-500/70 focus-visible:ring-red-500/30 shadow-[0_0_0_2px_rgba(239,68,68,0.15)]"
        : isValid
        ? "border-teal/40 focus-visible:ring-teal/30"
        : "border-border"
    }`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEO
        title="Contact Us"
        description="Get in touch with Kinnex IT Group. Call 1300 744 908, email hello@kinnexitgroup.com.au, or book a free 30-minute consultation. Perth-based IT support."
        canonical="/contact"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Kinnex IT Group",
          description: "Get in touch for managed IT support in Perth.",
          url: "https://kinnexitgroup.com.au/contact",
        }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative">
        <NetworkPulseBackground className="opacity-40" />
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
              Let's talk about your IT
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you need a full managed service or just want to chat about a specific problem — we're here. No obligation, no sales pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="pb-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              {/* Draft restored banner */}
              {draftRestored && status === "idle" && (
                <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-teal/5 border border-teal/20 mb-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-teal shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-teal/90">Draft restored from your last visit</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      clearDraft();
                      setFormData({ name: "", email: "", phone: "", company: "", serviceType: "", contactMethod: "email", message: "" });
                    }}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  >
                    Clear draft
                  </button>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div id="field-name">
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      placeholder="Your name"
                      className={getFieldClasses("name")}
                      disabled={status === "submitting"}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {touched.name && errors.name && (
                      <p id="name-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">Company</label>
                    <Input
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      placeholder="Company name"
                      className="bg-card border-border"
                      disabled={status === "submitting"}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div id="field-email">
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      placeholder="you@company.com.au"
                      className={getFieldClasses("email")}
                      disabled={status === "submitting"}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {touched.email && errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div id="field-phone">
                    <label className="text-sm font-medium text-foreground/80 mb-2 block">
                      Phone {formData.contactMethod === "phone" && <span className="text-red-400">*</span>}
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        const raw = e.target.value;
                        // Allow backspace/deletion to work naturally
                        if (raw.length < formData.phone.length) {
                          handleChange("phone", raw);
                        } else {
                          handleChange("phone", formatPhoneNumber(raw));
                        }
                      }}
                      onBlur={() => handleBlur("phone")}
                      placeholder="0412 345 678"
                      className={getFieldClasses("phone")}
                      disabled={status === "submitting"}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      maxLength={14}
                    />
                    {touched.phone && errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
               </div>
                {/* Service Type Dropdown */}
                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-2 block">
                    What do you need help with?
                  </label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) => handleChange("serviceType", value)}
                    disabled={status === "submitting"}
                  >
                    <SelectTrigger className="bg-card border-border w-full">
                      <SelectValue placeholder="Select a service area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="managed-it">Managed IT Support</SelectItem>
                      <SelectItem value="phone-systems">3CX Phone Systems</SelectItem>
                      <SelectItem value="network">Network & WiFi Installation</SelectItem>
                      <SelectItem value="cybersecurity">Cybersecurity & Compliance</SelectItem>
                      <SelectItem value="cloud">Cloud & Microsoft 365</SelectItem>
                      <SelectItem value="backup">Backup & Disaster Recovery</SelectItem>
                      <SelectItem value="new-business">New Business IT Setup</SelectItem>
                      <SelectItem value="other">Something else</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {/* Preferred Contact Method */}
                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-3 block">
                    Preferred contact method
                  </label>
                  <RadioGroup
                    value={formData.contactMethod}
                    onValueChange={(value) => handleChange("contactMethod", value)}
                    disabled={status === "submitting"}
                    className="flex gap-6"
                  >
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <RadioGroupItem value="email" id="contact-email" />
                      <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-teal" />
                        Email
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <RadioGroupItem value="phone" id="contact-phone" />
                      <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-teal" />
                        Phone
                      </span>
                    </label>
                  </RadioGroup>
                </div>
                <div id="field-message">
                  <label className="text-sm font-medium text-foreground/80 mb-2 block">
                    How can we help? <span className="text-red-400">*</span>
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => {
                      if (e.target.value.length <= MESSAGE_MAX_LENGTH) {
                        handleChange("message", e.target.value);
                      }
                    }}
                    onBlur={() => handleBlur("message")}
                    placeholder={messagePlaceholders[formData.serviceType] || messagePlaceholders[""]}
                    className={`${getFieldClasses("message")} min-h-[150px]`}
                    disabled={status === "submitting"}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    maxLength={MESSAGE_MAX_LENGTH}
                  />
                  {touched.message && errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </p>
                  )}
                  <div className="mt-1.5 flex justify-between items-center">
                    {formData.message.trim().length > 0 && formData.message.trim().length < 10 && !touched.message ? (
                      <p className="text-xs text-muted-foreground">
                        {10 - formData.message.trim().length} more characters needed
                      </p>
                    ) : (
                      <span />
                    )}
                    <p className={`text-xs transition-colors ${
                      formData.message.length >= MESSAGE_MAX_LENGTH
                        ? "text-red-400 font-medium"
                        : formData.message.length >= MESSAGE_MAX_LENGTH * 0.9
                        ? "text-yellow-400"
                        : "text-muted-foreground"
                    }`}>
                      {formData.message.length} / {MESSAGE_MAX_LENGTH}
                    </p>
                  </div>
                </div>

                {/* File Upload */}
                <div>
                  <label className="text-sm font-medium text-foreground/80 mb-2 block">
                    Attach a file <span className="text-muted-foreground font-normal">(optional, max 5MB)</span>
                  </label>
                  <div
                    className="relative"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    {!attachedFile ? (
                      <label
                        className={`flex flex-col items-center justify-center gap-2 px-4 py-6 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200 ${
                          isDragging
                            ? "border-teal bg-teal/10 scale-[1.01]"
                            : "hover:border-teal/50 hover:bg-teal/5"
                        } ${
                          fileError ? "border-red-500/70 bg-red-500/5" : "border-border"
                        } ${status === "submitting" ? "opacity-50 pointer-events-none" : ""}`}
                      >
                        <Upload className={`w-6 h-6 transition-colors ${isDragging ? "text-teal" : "text-muted-foreground"}`} />
                        <span className="text-sm text-muted-foreground text-center">
                          {isDragging ? "Drop your file here" : "Drag & drop or click to attach a screenshot or document"}
                        </span>
                        <input
                          type="file"
                          className="sr-only"
                          accept={ALLOWED_EXTENSIONS}
                          onChange={handleFileChange}
                          disabled={status === "submitting"}
                        />
                      </label>
                    ) : (
                      <div className="flex items-start gap-3 px-4 py-3 border border-teal/40 rounded-lg bg-teal/5">
                        {filePreview ? (
                          <img
                            src={filePreview}
                            alt="Preview"
                            className="w-14 h-14 object-cover rounded border border-border flex-shrink-0"
                          />
                        ) : (
                          <FileText className="w-10 h-10 text-teal flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0 py-0.5">
                          <p className="text-sm text-foreground truncate font-medium">{attachedFile.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {attachedFile.size < 1024
                              ? `${attachedFile.size} B`
                              : attachedFile.size < 1024 * 1024
                              ? `${(attachedFile.size / 1024).toFixed(0)} KB`
                              : `${(attachedFile.size / 1024 / 1024).toFixed(1)} MB`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="p-1.5 rounded-md hover:bg-red-500/10 transition-colors mt-0.5"
                          aria-label="Remove file"
                          disabled={status === "submitting"}
                        >
                          <X className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    )}
                  </div>
                  {fileError && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {fileError}
                    </p>
                  )}
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Supported: PNG, JPG, GIF, WebP, PDF, DOC, DOCX, TXT, CSV
                  </p>
                </div>

                {/* Privacy Consent Checkbox */}
                <div
                  id="field-privacy"
                  className={`flex items-start gap-3 ${shakeFields.privacy ? "animate-[shake_0.5s_ease-in-out]" : ""}`}
                >
                  <Checkbox
                    id="privacy-consent"
                    checked={privacyConsent}
                    onCheckedChange={(checked) => {
                      setPrivacyConsent(checked === true);
                      if (checked && errors.privacy) {
                        setErrors((prev) => ({ ...prev, privacy: undefined }));
                      }
                    }}
                    disabled={status === "submitting"}
                    className={`mt-0.5 ${errors.privacy && !privacyConsent ? "border-red-500 shadow-[0_0_0_2px_rgba(239,68,68,0.15)]" : ""}`}
                    aria-invalid={!!errors.privacy}
                  />
                  <label
                    htmlFor="privacy-consent"
                    className={`text-sm leading-relaxed cursor-pointer ${
                      errors.privacy && !privacyConsent ? "text-red-400" : "text-muted-foreground"
                    }`}
                  >
                    I agree to the{" "}
                    <a href="/privacy" className="text-teal hover:underline">
                      Privacy Policy
                    </a>{" "}
                    and consent to Kinnex IT Group collecting and processing my information to respond to this enquiry.
                    <span className="text-red-400 ml-0.5">*</span>
                  </label>
                </div>
                {errors.privacy && !privacyConsent && (
                  <p className="text-xs text-red-400 flex items-center gap-1 -mt-4">
                    <AlertCircle className="w-3 h-3" />
                    {errors.privacy}
                  </p>
                )}

                {/* Submit Button with states */}
                <div className="flex flex-col gap-3">
                <div className="flex items-center gap-4">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "submitting" || status === "success"}
                    className={`relative font-semibold transition-all duration-300 active:scale-[0.97] min-w-[180px] ${
                      status === "success"
                        ? "bg-green-500 text-white hover:bg-green-500"
                        : status === "error"
                        ? "bg-red-500 text-white hover:bg-red-500"
                        : status === "submitting"
                        ? "bg-teal/80 text-navy-deep cursor-wait"
                        : "bg-teal text-navy-deep hover:bg-teal/90"
                    }`}
                  >
                    {status === "submitting" && (
                      <span className="flex items-center">
                        <span className="relative mr-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span className="absolute inset-0 w-5 h-5 rounded-full border-2 border-navy-deep/20 animate-ping" />
                        </span>
                        Sending...
                      </span>
                    )}
                    {status === "success" && (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Sent!
                      </>
                    )}
                    {status === "error" && (
                      <>
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Failed — try again
                      </>
                    )}
                    {status === "idle" && (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send message
                      </>
                    )}
                  </Button>

                  {status === "submitting" && (
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-bounce" style={{ animationDelay: "300ms" }} />
                      </span>
                      Securely sending your message
                    </span>
                  )}
                </div>

                  {/* Progress bar during submission */}
                  {status === "submitting" && (
                    <div className="w-full h-1.5 bg-border/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal via-teal/70 to-teal rounded-full animate-[progress_2s_ease-in-out_infinite]" />
                    </div>
                  )}
                </div>

                {/* Animated Success Confirmation */}
                {status === "success" && (
                  <div className="relative rounded-xl border border-teal/30 bg-gradient-to-br from-teal/10 via-card to-card p-8 overflow-hidden animate-in fade-in zoom-in-95 duration-500">
                    {/* Animated particles */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      <div className="absolute top-2 left-[10%] w-2 h-2 rounded-full bg-teal/60 animate-bounce" style={{ animationDelay: "0ms", animationDuration: "1.5s" }} />
                      <div className="absolute top-4 left-[30%] w-1.5 h-1.5 rounded-full bg-green-400/50 animate-bounce" style={{ animationDelay: "200ms", animationDuration: "1.8s" }} />
                      <div className="absolute top-1 right-[20%] w-2.5 h-2.5 rounded-full bg-teal/40 animate-bounce" style={{ animationDelay: "400ms", animationDuration: "1.6s" }} />
                      <div className="absolute top-6 right-[35%] w-1.5 h-1.5 rounded-full bg-green-300/40 animate-bounce" style={{ animationDelay: "600ms", animationDuration: "2s" }} />
                      <div className="absolute top-3 left-[60%] w-2 h-2 rounded-full bg-teal/50 animate-bounce" style={{ animationDelay: "100ms", animationDuration: "1.7s" }} />
                    </div>

                    <div className="flex flex-col items-center text-center relative z-10">
                      {/* Animated checkmark circle */}
                      <div className="relative mb-4">
                        <div className="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center animate-in zoom-in-0 duration-500">
                          <svg
                            className="w-10 h-10 text-teal"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path
                              d="M5 13l4 4L19 7"
                              className="animate-[draw_0.6s_ease-out_0.3s_forwards]"
                              style={{
                                strokeDasharray: 24,
                                strokeDashoffset: 24,
                              }}
                            />
                          </svg>
                        </div>
                        {/* Pulse ring */}
                        <div className="absolute inset-0 rounded-full border-2 border-teal/40 animate-ping" style={{ animationDuration: "1.5s" }} />
                      </div>

                      <h3 className="text-lg font-display font-semibold text-white mb-1 animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: "300ms", animationFillMode: "backwards" }}>
                        Message sent successfully
                      </h3>
                      <p className="text-sm text-muted-foreground max-w-sm animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: "500ms", animationFillMode: "backwards" }}>
                        Thanks for reaching out. We typically respond within 2–4 business hours during AWST office hours (Mon–Fri 8am–5:30pm).
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                <h3 className="font-display font-semibold text-lg text-white">Contact Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-teal" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <a href="tel:1300744908" className="text-white font-medium hover:text-teal transition-colors">1300 744 908</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-teal" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href="mailto:hello@kinnexitgroup.com.au" className="text-white font-medium hover:text-teal transition-colors">hello@kinnexitgroup.com.au</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-teal mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-white font-medium">Perth, Western Australia</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-teal" />
                    <div>
                      <p className="text-sm text-muted-foreground">Business Hours</p>
                      <p className="text-white font-medium">Mon-Fri 8am - 5:30pm AWST</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-teal/30 rounded-lg p-8">
                <h3 className="font-display font-semibold text-lg text-white mb-3">Emergency Support</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Existing managed clients have 24/7 access to our emergency support line for critical issues.
                </p>
                <p className="text-teal font-medium text-sm">
              Managed clients: Check your welcome pack for the emergency number.
                </p>
              </div>

              {/* Calendly Booking Widget */}
              <div className="rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
                <h3 className="font-display font-semibold text-lg text-white mb-2">Book a Free Consultation</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Schedule a 30-minute discovery call. We'll review your setup and show you exactly how we can help.
                </p>
                <div className="rounded-lg overflow-hidden border border-border/40 bg-background">
                  <iframe
                    src={`https://calendly.com/${config.calendly.username}/${config.calendly.eventSlug}?hide_gdpr_banner=1&background_color=0a0f1a&text_color=e2e8f0&primary_color=2dd4bf`}
                    width="100%"
                    height="380"
                    frameBorder="0"
                    title="Schedule a consultation with Kinnex IT Group"
                    className="min-h-[380px]"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-3 text-center">
                  Free, no-obligation consultation · 30 minutes · Online or in-person
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
