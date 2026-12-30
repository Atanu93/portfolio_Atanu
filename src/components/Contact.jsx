import { useState } from "react";

import {
    Mail,
    Phone,
    MapPin,
    Copy,
    Check,
    Download,
    ArrowUpRight,
    Code2,
    Briefcase,
} from "lucide-react";

import { profile } from "../data/profile";

function Contact() {
    const [copyStatus, setCopyStatus] = useState("idle");

    // Copy email using the browser Clipboard API.

    const handleCopyEmail = async () => {
        setCopyStatus("copying");

        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard API unavailable");
            }

            await navigator.clipboard.writeText(
                profile.contact.email
            );

            setCopyStatus("success");
        } catch {
            setCopyStatus("error");
        }
    };

    return (
        <section
            id="contact"
            tabIndex={-1}
            aria-labelledby="contact-heading"
            className="
        hero-background section-shell
        border-t border-border
      "
        >
            <div className="section-container">

                <div
                    className="
            grid items-start gap-10
            lg:grid-cols-[1fr_1.1fr]
            lg:gap-16
          "
                >

                    {/* Contact Introduction */}

                    <div className="min-w-0">

                        <h2
                            id="contact-heading"
                            className="section-heading"
                        >
                            Let's{" "}

                            <span className="gradient-text">
                                Connect
                            </span>
                        </h2>

                        {profile.availability.openToWork && (
                            <div className="availability-badge mt-5">
                                <span
                                    className="status-dot"
                                    aria-hidden="true"
                                />

                                {profile.availability.status}
                                {" · Open to Relocate"}
                            </div>
                        )}

                        <p
                            className="
                mt-6 max-w-lg text-base
                leading-[1.85] text-muted
                sm:text-lg
              "
                        >
                            I'm looking for full-time Full Stack and
                            Backend Developer opportunities where I
                            can contribute my MERN stack experience,
                            problem-solving skills, and practical
                            AI integration knowledge.
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-muted">
                            {profile.relocation}.
                        </p>

                        {/* Primary Contact Actions */}

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <a
                                href={`mailto:${profile.contact.email}`}
                                className="
                  button-base button-primary
                  w-full sm:w-auto
                "
                            >
                                <Mail size={18} aria-hidden="true" />

                                Send Email
                            </a>

                            <a
                                href={profile.resume.downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  button-base button-secondary
                  w-full sm:w-auto
                "
                            >
                                <Download size={18} aria-hidden="true" />

                                Download Resume
                            </a>
                        </div>
                    </div>

                    {/* Contact Information Card */}

                    <div className="surface-card min-w-0 p-5 sm:p-7">

                        <h3
                            className="
                font-display text-xl
                font-semibold text-foreground
              "
                        >
                            Contact Information
                        </h3>

                        <div className="mt-6 space-y-5">

                            {/* Email */}

                            <div>
                                <div className="flex items-start gap-3">

                                    <div
                                        className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-xl bg-primary/10
                      text-primary-soft
                    "
                                    >
                                        <Mail
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs text-muted">
                                            Email
                                        </p>

                                        <a
                                            href={`mailto:${profile.contact.email}`}
                                            className="
                        mt-1 block break-all
                        text-sm font-medium
                        text-foreground
                        transition-colors
                        hover:text-primary-soft
                      "
                                        >
                                            {profile.contact.email}
                                        </a>

                                        {/* Copy Email Button */}

                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            disabled={copyStatus === "copying"}
                                            className="
                        button-base button-secondary
                        mt-3 min-h-9 px-3 py-2 text-xs
                      "
                                        >
                                            {copyStatus === "success" ? (
                                                <Check
                                                    size={15}
                                                    className="text-success"
                                                    aria-hidden="true"
                                                />
                                            ) : (
                                                <Copy
                                                    size={15}
                                                    aria-hidden="true"
                                                />
                                            )}

                                            {copyStatus === "copying"
                                                ? "Copying..."
                                                : copyStatus === "success"
                                                    ? "Copied"
                                                    : "Copy Email"}
                                        </button>

                                        {/* Accessible Clipboard Feedback */}

                                        <p
                                            role="status"
                                            className={`
                        mt-2 text-xs leading-relaxed
                        ${copyStatus === "error"
                                                    ? "text-danger"
                                                    : "text-success"
                                                }
                      `}
                                        >
                                            {copyStatus === "success" &&
                                                "Email address copied to clipboard."}

                                            {copyStatus === "error" &&
                                                "Unable to copy. Please select the email address manually."}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Phone */}

                            <div className="flex items-start gap-3 border-t border-border pt-5">
                                <div
                                    className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl bg-primary/10
                    text-primary-soft
                  "
                                >
                                    <Phone size={21} aria-hidden="true" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-muted">
                                        Phone
                                    </p>

                                    <a
                                        href={profile.contact.phoneLink}
                                        className="
                      mt-1 block text-sm
                      font-medium text-foreground
                      transition-colors
                      hover:text-primary-soft
                    "
                                    >
                                        {profile.contact.phone}
                                    </a>
                                </div>
                            </div>

                            {/* Location */}

                            <div className="flex items-start gap-3 border-t border-border pt-5">
                                <div
                                    className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl bg-primary/10
                    text-primary-soft
                  "
                                >
                                    <MapPin size={21} aria-hidden="true" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs text-muted">
                                        Location
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-foreground">
                                        {profile.location}
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Professional Social Links */}

                        <div className="mt-6 border-t border-border pt-5">

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                <a
                                    href={profile.contact.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    button-base button-secondary
                    justify-between
                  "
                                >
                                    <span className="flex items-center gap-2">
                                        <Code2
                                            size={18}
                                            aria-hidden="true"
                                        />

                                        GitHub
                                    </span>

                                    <ArrowUpRight
                                        size={15}
                                        aria-hidden="true"
                                    />
                                </a>

                                <a
                                    href={profile.contact.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    button-base button-secondary
                    justify-between
                  "
                                >
                                    <span className="flex items-center gap-2">
                                        <Briefcase
                                            size={18}
                                            aria-hidden="true"
                                        />

                                        LinkedIn
                                    </span>

                                    <ArrowUpRight
                                        size={15}
                                        aria-hidden="true"
                                    />
                                </a>

                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;
