"use client";

import { useRef, useState, type FormEvent } from "react";

export default function QuoteRequestForm() {
    const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
    const [copied, setCopied] = useState(false);
    const draftHeading = useRef<HTMLHeadingElement>(null);

    function prepareRequest(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const value = (name: string) => String(data.get(name) || "").trim();
        setDraft({
            subject: `Quote request: ${value("subject")}`,
            body: `Hello Aviate team,\n\nPlease help with the following quote request.\n\nName: ${value("name")}\nEmail: ${value("email")}\nAgency / organization: ${value("agency")}\nPhone: ${value("phone") || "Not provided"}\nQuote due by: ${value("due") || "Not specified"}\nDelivery destination: ${value("destination") || "Not specified"}\n\nProduct details / requirements:\n${value("details")}\n\nThank you,\n${value("name")}`,
        });
        setCopied(false);
        requestAnimationFrame(() => draftHeading.current?.focus());
    }

    return (
        <div className="min-w-0">
            <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.5rem)] font-[550] leading-[1.25] tracking-[-.035em]">
                Tell us what you need.
            </h2>
            <p className="max-w-[650px] text-base leading-[1.85] text-muted">
                Prepare an email request below, then send it from your email app. You can attach
                supporting documents before sending.
            </p>
            <form onSubmit={prepareRequest} className="mt-7 grid gap-6">
                <p className="text-sm leading-[1.8] text-muted">Fields marked * are required.</p>
                <div className="grid gap-5 sm:grid-cols-2">
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-name"
                    >
                        Your name *
                        <input
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                            id="quote-name"
                            name="name"
                            autoComplete="name"
                            required
                            maxLength={150}
                        />
                    </label>
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-email"
                    >
                        Email address *
                        <input
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                            id="quote-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={200}
                        />
                    </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-agency"
                    >
                        Agency / organization *
                        <input
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                            id="quote-agency"
                            name="agency"
                            autoComplete="organization"
                            required
                            maxLength={200}
                        />
                    </label>
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-phone"
                    >
                        Phone number
                        <input
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                            id="quote-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            maxLength={50}
                        />
                    </label>
                </div>
                <label
                    className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                    htmlFor="quote-subject"
                >
                    Request subject *
                    <input
                        className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                        id="quote-subject"
                        name="subject"
                        required
                        maxLength={180}
                        placeholder="For example: facility maintenance supplies"
                    />
                </label>
                <div className="grid gap-5 sm:grid-cols-2">
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-due"
                    >
                        Quote due by
                        <input
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                            id="quote-due"
                            name="due"
                            type="date"
                        />
                    </label>
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-destination"
                    >
                        Delivery city / ZIP code
                        <input
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 min-h-12"
                            id="quote-destination"
                            name="destination"
                            maxLength={200}
                        />
                    </label>
                </div>
                <label
                    className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                    htmlFor="quote-details"
                >
                    Product details / requirements *
                    <textarea
                        className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 resize-y leading-[1.75]"
                        id="quote-details"
                        name="details"
                        rows={7}
                        required
                        maxLength={5000}
                        placeholder="Include quantities, manufacturer, part numbers, and any specifications."
                    />
                </label>
                <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f] cursor-pointer justify-self-start"
                >
                    Prepare quote email
                </button>
            </form>
            {draft && (
                <section
                    className="mt-8 grid gap-5 rounded-md border border-t-[3px] border-line border-t-gold bg-page p-6"
                    aria-labelledby="draft-heading"
                >
                    <h3
                        className="text-xl font-semibold"
                        ref={draftHeading}
                        id="draft-heading"
                        tabIndex={-1}
                    >
                        Your email draft is ready.
                    </h3>
                    <p className="text-[.9375rem] leading-[1.8] text-muted">
                        Review the details below. Your request has not been sent.
                    </p>
                    <label
                        className="grid min-w-0 gap-[.6rem] text-[.9375rem] font-[550] text-ink"
                        htmlFor="quote-draft"
                    >
                        Email details
                        <textarea
                            className="w-full min-w-0 rounded-md border border-line bg-page px-4 py-[.85rem] text-base font-normal text-ink placeholder:text-muted/80 resize-y leading-[1.75]"
                            id="quote-draft"
                            value={`To: sales@aviateinc.com\nSubject: ${draft.subject}\n\n${draft.body}`}
                            readOnly
                            rows={12}
                        />
                    </label>
                    <div className="flex flex-wrap gap-3">
                        <a
                            className="inline-flex min-h-12 items-center justify-center rounded-md border border-transparent px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none bg-gold text-[#101c24] hover:bg-[#e5c55f]"
                            href={`mailto:sales@aviateinc.com?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
                        >
                            Open email app
                        </a>
                        <button
                            className="inline-flex min-h-12 items-center justify-center rounded-md border px-[1.4rem] text-[.9375rem] py-[.85rem] font-[650] no-underline transition-colors motion-reduce:transition-none border-line bg-transparent text-ink hover:border-accent hover:bg-surface-soft cursor-pointer"
                            type="button"
                            onClick={async () => {
                                try {
                                    await navigator.clipboard.writeText(
                                        `To: sales@aviateinc.com\nSubject: ${draft.subject}\n\n${draft.body}`,
                                    );
                                    setCopied(true);
                                } catch {
                                    setCopied(false);
                                }
                            }}
                        >
                            Copy email details
                        </button>
                    </div>
                    <p className="text-[.9375rem] leading-[1.8] text-muted" role="status">
                        {copied
                            ? "Email details copied."
                            : "You can also select and copy the email details above."}
                    </p>
                </section>
            )}
        </div>
    );
}
