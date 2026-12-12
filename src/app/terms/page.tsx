import type { Metadata } from "next";
import Link from "next/link";
import { SITE_META } from "@/data/digibird";

export const metadata: Metadata = {
  title: "Terms & Conditions — digibird.in",
  description:
    "Website Terms & Conditions governing access to and use of www.digibird.in.",
};

export default function TermsPage() {
  return (
    <section className="section-space bg-[#F4EFE9] pt-[124px]! text-[#464645] md:pt-[152px]!">
      <div className="container-digibird">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <aside className="md:col-span-3">
            <div className="space-y-2 md:sticky md:top-28">
              <p className="type-section-label text-[#464645]/75">
                / terms & conditions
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
                Terms &amp; Conditions
              </h1>
              <p className="type-lead mt-4 text-[#464645]/85">
                <strong className="font-semibold text-[#464645]">
                  PLEASE READ THESE TERMS CAREFULLY.
                </strong>{" "}
                By accessing or using www.digibird.in (the &ldquo;Website&rdquo;),
                you agree to these Terms &amp; Conditions. If you do not agree,
                please do not use the Website.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                1. About these terms
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website is operated by Digibird.in (&ldquo;Digibird.in&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), a
                social media, content production, shoots and design agency based
                in Vadodara, Gujarat, India.
              </p>
              <p className="type-body text-[#464645]/85">
                These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your
                access to and use of the Website, including its pages,
                portfolio, forms and other content. They apply to Website use
                only. Any services supplied by Digibird.in to a client are
                governed by the separate proposal, statement of work, service
                agreement or other written contract accepted by the parties
                (&ldquo;Client Agreement&rdquo;). If a Client Agreement
                conflicts with these Terms, the Client Agreement will prevail
                for the services covered by it.
              </p>
              <p className="type-body text-[#464645]/85">
                In these Terms, &ldquo;you&rdquo; and &ldquo;your&rdquo; mean
                any person accessing or using the Website.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                2. Eligibility and acceptable use
              </h2>
              <p className="type-body text-[#464645]/85">
                You may use the Website for lawful personal or business
                purposes, including learning about our services, viewing our
                work and contacting us. You must be at least 18 years old to use
                the Website independently. If you are under 18, you may use it
                only with the involvement and permission of a parent or legal
                guardian.
              </p>
              <p className="type-body text-[#464645]/85">
                You agree that you will not:
              </p>
              <ul className="list-disc space-y-2 pl-5 type-body text-[#464645]/85">
                <li>
                  copy, reproduce, scrape, download, distribute, modify or
                  republish Website content except as expressly permitted by
                  these Terms or applicable law;
                </li>
                <li>
                  use a contact form or other communication channel to send
                  spam, unsolicited promotions, misleading information, abusive
                  material or unlawful content;
                </li>
                <li>
                  attempt to gain unauthorised access to the Website, its hosting
                  environment, servers, accounts or related systems;
                </li>
                <li>
                  interfere with, damage, overload or disrupt the Website, its
                  security or its normal operation;
                </li>
                <li>
                  upload, transmit or introduce malware, viruses or other
                  harmful code;
                </li>
                <li>
                  impersonate Digibird.in, a member of our team, a client or
                  another person, or misrepresent your affiliation with them;
                </li>
                <li>
                  use automated tools to access or collect Website content in a
                  way that places an unreasonable burden on the Website or
                  breaches these Terms; or
                </li>
                <li>
                  use the Website in breach of applicable law, including
                  applicable Indian information technology laws.
                </li>
              </ul>
              <p className="type-body text-[#464645]/85">
                We may restrict, suspend or block access to the Website where we
                reasonably believe that these Terms have been breached, the
                Website is at risk, or action is required by law.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                3. Intellectual property and permitted sharing
              </h2>
              <p className="type-body text-[#464645]/85">
                Unless stated otherwise, the Website and its content are owned by
                Digibird.in or licensed to us. This includes text, copy,
                graphics, layouts, photographs, videos, reels, animations,
                designs, branding, logos, compilations and the Website&rsquo;s
                underlying code and visual presentation. These materials are
                protected by applicable intellectual property laws.
              </p>
              <p className="type-body text-[#464645]/85">
                You may view the Website and share links to its pages. You must
                not reproduce, adapt, edit, publish, distribute, sell,
                commercially exploit or create derivative works from Website
                content without our prior written permission, except where
                permitted by applicable law.
              </p>
              <p className="type-body text-[#464645]/85">
                Nothing in these Terms transfers ownership of any intellectual
                property to you. Any permission we grant must be in writing and
                may be subject to conditions.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                4. Client work, portfolio material and third-party marks
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website may display projects, campaign materials,
                photographs, videos, designs, brand names and logos created for
                or associated with our clients. Ownership and usage rights in
                that work are determined by the relevant Client Agreement and
                any third-party licences or permissions.
              </p>
              <p className="type-body text-[#464645]/85">
                Portfolio items are displayed to illustrate our experience and
                work. Their appearance on the Website does not mean that the
                relevant client endorses Digibird.in, sponsors the Website, or
                has any partnership or affiliation with you. Client names, logos
                and other third-party marks remain the property of their
                respective owners.
              </p>
              <p className="type-body text-[#464645]/85">
                If you believe that material on the Website infringes your
                intellectual property rights, please email{" "}
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  {SITE_META.email}
                </a>{" "}
                with the relevant page or material, a description of your rights
                and your contact details. We will review the notice and take
                appropriate action where warranted.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                5. Enquiries, proposals and commencement of services
              </h2>
              <p className="type-body text-[#464645]/85">
                Submitting an enquiry, requesting a callback, sending a message
                or receiving a response from us does not create a client
                relationship, partnership, agency relationship or binding
                service contract.
              </p>
              <p className="type-body text-[#464645]/85">
                A project or service engagement begins only when the parties
                have accepted the applicable proposal or Client Agreement and
                satisfied any stated conditions for commencement, such as
                payment of an agreed advance. The scope, deliverables, fees,
                timelines, revisions, payment terms and responsibilities will be
                set out in that document.
              </p>
              <p className="type-body text-[#464645]/85">
                Information about budgets, packages, indicative prices,
                timelines or services on the Website is provided for general
                guidance only. It is not a binding offer and may change. A
                quotation will be governed by its stated validity period and
                conditions.
              </p>
              <p className="type-body text-[#464645]/85">
                We aim to respond to enquiries within two working days. This is
                an estimate only and is not a guaranteed response time. Please
                provide accurate contact information; we are not responsible for
                delays or failed replies caused by inaccurate or incomplete
                details.
              </p>
              <p className="type-body text-[#464645]/85">
                Please do not submit confidential, proprietary or sensitive
                information through a general Website form. If you need to share
                such information, contact us first to discuss an appropriate
                method and, where suitable, a non-disclosure agreement. Unless
                the parties have agreed otherwise in writing, we are not
                required to treat unsolicited information as confidential.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                6. Website availability and changes
              </h2>
              <p className="type-body text-[#464645]/85">
                We may update, modify, suspend or discontinue any part of the
                Website, including its content, features or availability, at any
                time. We do not guarantee uninterrupted, secure or error-free
                access. We may carry out maintenance or experience outages,
                including because of hosting, network or third-party service
                issues.
              </p>
              <p className="type-body text-[#464645]/85">
                We may correct errors, update portfolio items or remove content
                without prior notice. We are not obliged to keep any particular
                page, feature or item available.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                7. Third-party links, embeds and services
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website may contain links to or embedded content from
                third-party websites and platforms, including Instagram,
                LinkedIn, YouTube and video-hosting providers. These services
                are operated independently of Digibird.in.
              </p>
              <p className="type-body text-[#464645]/85">
                We do not control and are not responsible for third-party
                content, terms, security, availability, cookies or privacy
                practices. Your interaction with a third-party service is
                governed by that provider&rsquo;s terms and policies. The
                inclusion of a link or embed does not amount to our endorsement
                of that service.
              </p>
              <p className="type-body text-[#464645]/85">
                Third-party content may stop working, change or become
                unavailable without notice. Third-party providers may collect
                information or use cookies when their content is loaded; please
                review their policies for details.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                8. Disclaimers
              </h2>
              <p className="type-body text-[#464645]/85">
                The Website and its content are provided on an &ldquo;as
                is&rdquo; and &ldquo;as available&rdquo; basis. To the extent
                permitted by law, we make no representation or warranty, express
                or implied, that the Website or its content will be accurate,
                complete, current, suitable for a particular purpose,
                uninterrupted, secure or free from errors, defects or harmful
                components.
              </p>
              <p className="type-body text-[#464645]/85">
                Any descriptions of our services, experience, client portfolio,
                campaign performance, audience figures, views, engagement,
                leads, sales or other results are illustrative or relate to
                particular work and circumstances. Past performance, case studies
                and examples are not promises or guarantees of future results.
                Outcomes may depend on factors outside our control, including
                platform algorithms, media budgets, market conditions, client
                inputs and audience behaviour.
              </p>
              <p className="type-body text-[#464645]/85">
                Website content is not professional, legal, financial or other
                specialist advice and should not be relied upon as a substitute
                for advice tailored to your circumstances.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                9. Limitation of liability
              </h2>
              <p className="type-body text-[#464645]/85">
                To the maximum extent permitted by applicable law, Digibird.in
                and its owners, employees, contractors and representatives will
                not be liable for indirect, incidental, special, exemplary or
                consequential loss, or for loss of profits, revenue, business
                opportunity, goodwill, anticipated savings, data or business
                interruption, arising out of or in connection with your access
                to or use of, or inability to use, the Website.
              </p>
              <p className="type-body text-[#464645]/85">
                To the maximum extent permitted by law, we will not be
                responsible for loss arising from reliance on Website content,
                third-party websites or services, unauthorised access to your
                device or data, or events beyond our reasonable control.
              </p>
              <p className="type-body text-[#464645]/85">
                Nothing in these Terms excludes or limits any liability that
                cannot lawfully be excluded or limited under applicable Indian
                law, including liability arising from fraud or wilful misconduct
                where such exclusion is not permitted.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                10. Your responsibility and indemnity
              </h2>
              <p className="type-body text-[#464645]/85">
                You are responsible for your use of the Website and for any
                material you submit through it. To the extent permitted by law,
                you agree to indemnify and hold harmless Digibird.in and its
                owners, employees and representatives against third-party claims,
                losses, liabilities, damages and reasonable costs arising
                directly from your unlawful use of the Website, your breach of
                these Terms, or your infringement of another person&rsquo;s
                rights. This clause does not apply to the extent a claim is
                caused by our own unlawful act or conduct for which we are
                legally responsible.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                11. Privacy and cookies
              </h2>
              <p className="type-body text-[#464645]/85">
                Our{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  Privacy Policy
                </Link>{" "}
                explains how we collect, use, disclose, retain and protect
                personal data submitted through or collected via the Website,
                and describes the choices and rights available to individuals
                under applicable data protection law, including the Digital
                Personal Data Protection Act, 2023, to the extent applicable.
              </p>
              <p className="type-body text-[#464645]/85">
                Please read the{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  Privacy Policy
                </Link>{" "}
                alongside these Terms. Where consent is required by law for a
                particular processing activity, we will seek it through an
                appropriate process; use of the Website does not replace any
                consent or notice that the law requires us to obtain or provide.
              </p>
              <p className="type-body text-[#464645]/85">
                The Website or third-party embedded services may use cookies or
                similar technologies. Please refer to our Cookie Policy, if
                provided, and the relevant third-party provider policies for
                more information.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                12. Changes to these Terms
              </h2>
              <p className="type-body text-[#464645]/85">
                We may revise these Terms from time to time. The &ldquo;Last
                updated&rdquo; date at the beginning of this document indicates
                when they were most recently revised. The updated Terms will
                apply from the date they are posted on the Website. Your
                continued use of the Website after the updated Terms are posted
                indicates your acceptance of the revised Terms. If you do not
                agree, you should stop using the Website.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">
                13. Governing law and jurisdiction
              </h2>
              <p className="type-body text-[#464645]/85">
                These Terms are governed by the laws of India. Subject to any
                mandatory legal requirements, the courts having jurisdiction in
                Vadodara, Gujarat, India will have exclusive jurisdiction over
                disputes arising out of or in connection with these Terms or
                your use of the Website.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">14. General</h2>
              <p className="type-body text-[#464645]/85">
                If any provision of these Terms is held invalid, unlawful or
                unenforceable, that provision will be severed or limited to the
                minimum extent necessary, and the remaining provisions will
                continue in effect.
              </p>
              <p className="type-body text-[#464645]/85">
                Our failure or delay in exercising a right under these Terms
                does not waive that right. You may not transfer or assign your
                rights or obligations under these Terms without our prior
                written consent. We may assign our rights and obligations as
                part of a restructuring, business transfer or sale, subject to
                applicable law.
              </p>
              <p className="type-body text-[#464645]/85">
                These Terms, together with the{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-4 hover:text-[#1F1F1F]"
                >
                  Privacy Policy
                </Link>{" "}
                and any other policies expressly incorporated by reference, form
                the terms governing your use of the Website. They do not replace
                or amend a separate Client Agreement.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#464645]/15 pt-6">
              <h2 className="type-card-title text-[#464645]">15. Contact</h2>
              <p className="type-body text-[#464645]/85">
                For questions, notices or concerns relating to these Terms,
                please contact:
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
