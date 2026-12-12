import type { Metadata } from "next";
import Link from "next/link";
import { SITE_META } from "@/data/digibird";

export const metadata: Metadata = {
  title: "Privacy Policy — digibird.in",
  description:
    "How Digibird.in collects, uses, stores, discloses, and protects personal information under applicable Indian law including the DPDP Act, 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-space bg-[#F4EFE9] pt-[124px]! text-[#464645] md:pt-[152px]!">
      <div className="container-digibird">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <aside className="md:col-span-3">
            <div className="space-y-2 md:sticky md:top-28">
              <p className="type-section-label text-[#464645]/75">
                / privacy policy
              </p>
              <p className="type-mono-small pt-2 text-[#464645]/75">
                Website: www.{SITE_META.domain}
              </p>
              <p className="type-mono-small text-[#464645]/75">
                Last updated: 12 December 2026
              </p>
            </div>
          </aside>

          <div className="max-w-[68ch] space-y-8 md:col-span-9">
            <div>
              <h1 className="type-principles text-[#464645]">
                Privacy Policy
              </h1>
              <p className="type-lead mt-4 text-[#464645]/85">
                <strong className="font-semibold text-[#464645]">
                  YOUR PRIVACY MATTERS TO US.
                </strong>{" "}
                This Privacy Policy explains how Digibird.in may collect, use,
                store, disclose and protect personal information when you visit
                www.digibird.in or contact us through the Website.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">1. Who we are</h2>
              <p className="type-body text-[#464645]/85">
                Digibird.in (&ldquo;Digibird.in&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo; or &ldquo;our&rdquo;) is a social media,
                content production, shoots and design agency based in Vadodara,
                Gujarat, India. We operate www.digibird.in (the
                &ldquo;Website&rdquo;).
              </p>
              <p className="type-body text-[#464645]/85">
                For privacy-related questions or requests, you can contact us at{" "}
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  {SITE_META.email}
                </a>{" "}
                or use the contact details in section 17.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                2. Scope of this Policy
              </h2>
              <p className="type-body text-[#464645]/85">
                This Policy applies to personal data collected through the
                Website, including when you browse our pages, submit an enquiry,
                request information, or otherwise contact us through Website
                channels.
              </p>
              <p className="type-body text-[#464645]/85">
                This Policy does not govern personal data we process solely
                under a separate client services agreement, employment
                arrangement, supplier agreement or other separate relationship.
                Those activities may be covered by additional notices or
                contractual terms. If a separate notice applies to a particular
                activity, that notice should be read together with this Policy.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                3. Personal data we may collect
              </h2>
              <p className="type-body text-[#464645]/85">
                The information we collect depends on how you interact with the
                Website and which features are enabled. It may include:
              </p>
              <ul className="list-disc space-y-2 pl-5 type-body text-[#464645]/85">
                <li>
                  Contact and identity details: your name, business or
                  organisation name, email address, phone number, job title and
                  city or location.
                </li>
                <li>
                  Enquiry details: the services you are interested in, project
                  description, indicative budget, preferred timelines, messages
                  and any information you choose to include in a form or email.
                </li>
                <li>
                  Communication records: messages, correspondence, meeting or
                  call notes, and records of our responses to your enquiry.
                </li>
                <li>
                  Technical and usage information: IP address, browser and
                  device information, operating system, approximate location
                  derived from technical information, pages viewed, referring
                  pages, access times and interaction data, where collected by
                  our hosting, security, analytics or similar tools.
                </li>
                <li>
                  Cookie and similar technology information: identifiers and
                  preferences collected through cookies, pixels or comparable
                  technologies, if these technologies are used on the Website
                  and enabled in your browser.
                </li>
              </ul>
              <p className="type-body text-[#464645]/85">
                Please do not submit sensitive personal data, payment card
                details, passwords, government identity numbers or confidential
                business information through a general Website enquiry form. We
                do not request these details through the Website.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                4. How we collect information
              </h2>
              <p className="type-body text-[#464645]/85">
                We may collect personal data directly from you when you complete
                a contact or enquiry form, email or call us, request a proposal,
                or otherwise communicate with us.
              </p>
              <p className="type-body text-[#464645]/85">
                Some technical information may be collected automatically by the
                Website, its hosting provider, security tools, analytics tools
                or embedded third-party services. We may also receive
                information from a person who refers you to us, where they are
                permitted to share it.
              </p>
              <p className="type-body text-[#464645]/85">
                If you provide personal data about another individual, please
                ensure you are authorised to share it and that the individual
                has been informed where required by law.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                5. Why we use personal data
              </h2>
              <p className="type-body text-[#464645]/85">
                Depending on the information and the context, we may use
                personal data to:
              </p>
              <ul className="list-disc space-y-2 pl-5 type-body text-[#464645]/85">
                <li>
                  respond to enquiries, contact you and understand your project
                  requirements;
                </li>
                <li>
                  prepare proposals, estimates or other information you request;
                </li>
                <li>
                  communicate about our services and manage a potential business
                  relationship;
                </li>
                <li>
                  operate, maintain, secure, troubleshoot and improve the
                  Website;
                </li>
                <li>
                  understand Website traffic and performance, where analytics
                  are enabled and lawfully configured;
                </li>
                <li>
                  prevent spam, fraud, misuse, security incidents and unlawful
                  activity;
                </li>
                <li>maintain business, accounting and administrative records;</li>
                <li>
                  comply with applicable laws, regulations, legal processes and
                  lawful requests; and
                </li>
                <li>
                  send marketing or promotional communications where permitted
                  and, where required, with your consent.
                </li>
              </ul>
              <p className="type-body text-[#464645]/85">
                We will seek to use personal data only for purposes that are
                lawful and reasonably connected to the interaction or purpose
                explained to you. If we need to use it for a materially
                different purpose, we will provide any notice or seek any consent
                required by applicable law.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                6. Legal basis, notice and consent
              </h2>
              <p className="type-body text-[#464645]/85">
                We process personal data in accordance with applicable Indian
                law, including the Digital Personal Data Protection Act, 2023
                (&ldquo;DPDP Act&rdquo;) and the Digital Personal Data
                Protection Rules, 2025, as and when the relevant provisions
                become applicable. Depending on the activity and the
                commencement status of the relevant provisions, processing may be
                based on your consent or another lawful permitted basis.
              </p>
              <p className="type-body text-[#464645]/85">
                Where consent is required, we will provide an appropriate notice
                describing the personal data and purpose and seek consent
                through a clear affirmative action. You may withdraw consent
                using the method described in the relevant notice or by
                contacting us. Withdrawal does not affect processing carried out
                before withdrawal, and we may retain or process information
                where permitted or required by law.
              </p>
              <p className="type-body text-[#464645]/85">
                The DPDP Act and Rules have phased commencement dates. This
                Policy describes our approach and will be updated as applicable
                provisions take effect.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                7. When we share personal data
              </h2>
              <p className="type-body text-[#464645]/85">
                We do not sell your personal data. We may share it where
                reasonably necessary for the purposes described in this Policy,
                including with:
              </p>
              <ul className="list-disc space-y-2 pl-5 type-body text-[#464645]/85">
                <li>
                  Service providers: Website hosting, form handling, email,
                  cloud storage, security, analytics, IT support and other
                  vendors that help us operate the Website or respond to
                  enquiries.
                </li>
                <li>
                  Professional advisers: lawyers, accountants, auditors and
                  other advisers who are subject to appropriate duties of
                  confidentiality.
                </li>
                <li>
                  Authorities and other parties: courts, regulators, law
                  enforcement agencies or other persons where disclosure is
                  required by law, legal process or to protect rights, safety and
                  security.
                </li>
                <li>
                  Business transfers: a successor or relevant party in
                  connection with a merger, restructuring, financing, acquisition
                  or transfer of all or part of our business, subject to
                  appropriate safeguards and applicable law.
                </li>
              </ul>
              <p className="type-body text-[#464645]/85">
                Where service providers process personal data on our behalf, we
                will use appropriate contractual and organisational measures as
                required by applicable law. We do not authorise service
                providers to use personal data for their own unrelated purposes.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                8. Third-party platforms and embedded content
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website may link to or embed content from third-party
                platforms such as Instagram, LinkedIn and YouTube, or use
                third-party video, map, social media or other services. If you
                interact with or load such content, the third party may collect
                information directly from your browser or device, including
                through cookies or similar technologies.
              </p>
              <p className="type-body text-[#464645]/85">
                Those third parties operate independently and their privacy
                practices are governed by their own policies. We do not control
                their data collection or use. Please review the privacy policies
                and settings of the relevant services. Where practicable, we
                will configure embeds and integrations in a manner appropriate
                to the Website&rsquo;s functionality and applicable law.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                9. Cookies and analytics
              </h2>
              <p className="type-body text-[#464645]/85">
                Cookies are small files stored on your device. The Website may
                use essential cookies or similar technologies to support
                security, basic functionality, preferences and performance. If
                analytics, advertising or other non-essential tracking
                technologies are used, we will provide any notice and choice
                mechanism required by applicable law.
              </p>
              <p className="type-body text-[#464645]/85">
                You can manage cookies through your browser settings, including
                blocking or deleting cookies. Disabling certain cookies may
                affect Website functionality. Browser-level controls may not
                automatically disable all third-party technologies; please also
                review the settings and policies of those providers.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                10. Data retention
              </h2>
              <p className="type-body text-[#464645]/85">
                We retain personal data only for as long as reasonably necessary
                for the purpose for which it was collected, including responding
                to enquiries, maintaining business records, resolving disputes,
                enforcing agreements, meeting legal or regulatory requirements
                and protecting the Website.
              </p>
              <p className="type-body text-[#464645]/85">
                Retention periods depend on the type of information, the nature
                of the interaction and applicable legal requirements. When
                personal data is no longer required, we will take reasonable
                steps to delete it or irreversibly anonymise it, unless
                retention is required or permitted by law.
              </p>
              <p className="type-body text-[#464645]/85">
                If you ask us to delete information, we will assess the request
                and explain if any information must be retained for legal,
                security, dispute-resolution or other lawful reasons.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">11. Security</h2>
              <p className="type-body text-[#464645]/85">
                We use reasonable technical and organisational measures designed
                to protect personal data against unauthorised access,
                disclosure, alteration, loss or misuse. These measures may
                include access controls, account permissions, secure hosting
                and service-provider safeguards, as appropriate to the nature of
                the information and risks.
              </p>
              <p className="type-body text-[#464645]/85">
                No website, email transmission or storage system can be
                guaranteed to be completely secure. Please avoid sending
                confidential or sensitive information through general Website
                forms or unencrypted email. If you believe your interaction
                with us or your personal data may have been compromised,
                contact us promptly.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                12. Your choices and privacy rights
              </h2>
              <p className="type-body text-[#464645]/85">
                Subject to applicable law and the commencement of relevant legal
                provisions, you may have rights to:
              </p>
              <ul className="list-disc space-y-2 pl-5 type-body text-[#464645]/85">
                <li>
                  request information about the personal data we process about
                  you and the processing activities, as provided by law;
                </li>
                <li>
                  request correction or updating of inaccurate or incomplete
                  personal data;
                </li>
                <li>
                  request erasure of personal data where the applicable legal
                  conditions are met;
                </li>
                <li>withdraw consent where processing is based on consent;</li>
                <li>raise a grievance or privacy concern with us; and</li>
                <li>
                  exercise any other rights available under applicable data
                  protection law.
                </li>
              </ul>
              <p className="type-body text-[#464645]/85">
                To make a request, email{" "}
                <a
                  href={`mailto:${SITE_META.email}?subject=Privacy%20Request`}
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  {SITE_META.email}
                </a>{" "}
                with the subject line &ldquo;Privacy Request&rdquo;. Please
                describe your request and provide enough information for us to
                identify the relevant interaction. We may ask for reasonable
                information to verify your identity and protect against
                unauthorised requests. We will respond within the time required
                by applicable law.
              </p>
              <p className="type-body text-[#464645]/85">
                You may also nominate another individual to exercise rights on
                your behalf where, and in the manner, permitted by applicable
                law. If you are dissatisfied with our response, you may have the
                right to approach the Data Protection Board of India or another
                competent authority, as applicable under law.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                13. Children&rsquo;s privacy
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website is intended for a general audience and is not
                designed to knowingly collect personal data from children.
                Please do not submit a child&rsquo;s personal data through the
                Website unless you are their parent or lawful guardian and are
                authorised to do so.
              </p>
              <p className="type-body text-[#464645]/85">
                Where applicable law requires verifiable parental or guardian
                consent for processing a child&rsquo;s personal data, we will
                implement the required process before such processing. We will
                not knowingly engage in tracking or behavioural monitoring of
                children or targeted advertising directed at children where
                prohibited by applicable law.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                14. International processing
              </h2>
              <p className="type-body text-[#464645]/85">
                Some of our service providers or third-party platforms may
                process or store information on servers located outside India.
                Where personal data is transferred or made accessible outside
                India, we will do so subject to applicable law and any
                restrictions or safeguards that apply to the relevant transfer.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                15. Links to other websites
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website may contain links to websites that are not operated
                by Digibird.in. We are not responsible for the privacy, security
                or content practices of those websites. When you leave our
                Website, please read the privacy policy of the website you
                visit.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                16. Changes to this Policy
              </h2>
              <p className="type-body text-[#464645]/85">
                We may update this Policy to reflect changes in our Website,
                business practices, service providers or applicable law. The
                &ldquo;Last updated&rdquo; date at the beginning of this Policy
                indicates when it was most recently revised. The updated version
                will be published on the Website. Where required by law, we will
                provide additional notice or seek consent for material changes.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                17. Contact and grievance requests
              </h2>
              <p className="type-body text-[#464645]/85">
                For privacy questions, requests, complaints or grievances,
                contact:
              </p>
              <div className="space-y-1 type-body text-[#464645]/85">
                <p className="font-semibold text-[#464645]">Digibird.in</p>
                <p>Vadodara, Gujarat, India</p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="underline underline-offset-4 hover:text-[#1F1F1F]"
                  >
                    {SITE_META.email}
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+919408727957"
                    className="underline underline-offset-4 hover:text-[#1F1F1F]"
                  >
                    {SITE_META.phones[0]}
                  </a>{" "}
                  |{" "}
                  <a
                    href="tel:+918320133277"
                    className="underline underline-offset-4 hover:text-[#1F1F1F]"
                  >
                    {SITE_META.phones[1]}
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <Link
                    href="/"
                    className="underline underline-offset-4 hover:text-[#1F1F1F]"
                  >
                    www.{SITE_META.domain}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
