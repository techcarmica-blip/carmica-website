import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import {
  BUSINESS_NAME,
  BRAND_NAME_SHORT,
  SITE_URL,
  ADDRESS_FULL,
  SALE_EMAIL,
  PHONE_DISPLAY,
  WHATSAPP_DIGITS,
  mailtoHref,
} from '../constants/site'

const LAST_UPDATED = 'June 8, 2026'

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="font-display font-semibold text-xl text-accent-gold mb-4 pb-3 border-b border-gold-subtle">
      {title}
    </h2>
    <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
      {children}
    </div>
  </div>
)

const PrivacyPolicy = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description={`How ${BUSINESS_NAME} collects, uses, and protects your information across our website, WhatsApp, Instagram, and Meta advertising.`}
        canonical="/privacy-policy"
        noindex
      />

      <SectionWrapper className="bg-bg-surface" tight>
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Legal</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-5">
            Privacy Policy
          </h1>
          <p className="text-text-secondary leading-relaxed">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-3xl mx-auto">

          <Section title="1. Overview">
            <p>
              {BUSINESS_NAME} (&ldquo;{BRAND_NAME_SHORT}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
              operates the website {SITE_URL} and our studio at {ADDRESS_FULL} (together, the
              &ldquo;Service&rdquo;). This Privacy Policy explains what information we collect, how we
              use it, who we share it with, and the choices you have. By using our Service, contacting
              us via WhatsApp, phone, Instagram, Facebook, or by submitting any form on our site or
              through our advertising, you agree to the practices described here.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>We collect information you provide directly and information generated through your interactions with us:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                <strong className="text-text-primary">Contact and booking details</strong> — name, phone
                number, WhatsApp number, email address, car make/model, locality/area, service interest,
                budget range, and timeline, submitted via our website forms, lead magnets (e.g. the Paint
                Health Score quiz), WhatsApp chats, phone calls, Instagram DMs, or in person at the studio.
              </li>
              <li>
                <strong className="text-text-primary">Meta Lead Ads data</strong> — when you submit a lead
                form through a Facebook or Instagram advertisement, Meta shares the information you
                entered (such as name, phone number, and any custom questions you answered) with us so we
                can follow up with you.
              </li>
              <li>
                <strong className="text-text-primary">Messaging data</strong> — conversations and metadata
                from WhatsApp, Instagram Direct Messages, and Facebook Messenger when you message our
                business accounts, including message content, timestamps, and your platform-provided
                profile information (name, profile photo, phone number where applicable).
              </li>
              <li>
                <strong className="text-text-primary">Technical and usage data</strong> — IP address,
                browser type, device type, pages viewed, referring URLs, and on-site actions, collected
                automatically through cookies, Google Tag Manager, Google Analytics/Ads, and the Meta
                Pixel (see Section 5).
              </li>
              <li>
                <strong className="text-text-primary">Service and vehicle records</strong> — job cards,
                before/after photos and videos, gloss-meter readings, and service history connected to
                bookings made at the studio.
              </li>
            </ul>
          </Section>

          <Section title="3. How We Use Your Information">
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>To respond to enquiries, qualify leads, and book appointments for ceramic coating, PPF, detailing, and related services.</li>
              <li>To send booking confirmations, service updates, reminders, and follow-ups via WhatsApp, SMS, phone, email, or Instagram/Messenger.</li>
              <li>To run and measure the performance of our advertising campaigns on Meta (Facebook/Instagram) and Google, including conversion tracking and audience building.</li>
              <li>To improve our website, services, and customer experience, and to maintain accurate service/job records for your vehicle.</li>
              <li>To comply with legal obligations, prevent fraud, and protect the rights and safety of {BRAND_NAME_SHORT}, our customers, and the public.</li>
            </ul>
            <p>
              We do not use your information to make any automated decision that produces a legal or
              similarly significant effect on you, and we never sell your personal information.
            </p>
          </Section>

          <Section title="4. Meta Platforms — Facebook, Instagram, WhatsApp & Lead Ads">
            <p>
              {BRAND_NAME_SHORT} uses Meta&rsquo;s advertising and messaging products (Facebook Page,
              Instagram Business account, Meta Ads, Meta Lead Ads, WhatsApp Business, Instagram/Messenger
              automation via Meta&rsquo;s developer platform). Our use of information received from Meta
              Platforms, Inc. (&ldquo;Meta&rdquo;) adheres to the
              {' '}<a href="https://developers.facebook.com/devpolicy/" target="_blank" rel="noopener noreferrer" className="text-accent-gold hover:underline">Meta Platform Terms</a>
              {' '}and
              {' '}<a href="https://developers.facebook.com/policy/" target="_blank" rel="noopener noreferrer" className="text-accent-gold hover:underline">Meta Developer Policies</a>.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                <strong className="text-text-primary">Lead Ads:</strong> If you submit a lead form on
                Facebook or Instagram, Meta transfers the details you provided directly to us (or to our
                CRM via Meta&rsquo;s Lead Ads API/integration partners) so we can contact you about the
                service you enquired about. We use this data only for the purpose you submitted it for —
                following up on your enquiry — and retain it as described in Section 7.
              </li>
              <li>
                <strong className="text-text-primary">Messaging (Instagram DM / WhatsApp / Messenger):</strong>
                {' '}When you message us, we (or our AI-assisted reply tools, operating under our
                supervision) may access your message content and basic profile information through
                Meta&rsquo;s messaging APIs to answer questions, share pricing, check availability, and
                book appointments. A human team member can take over any conversation at any time.
              </li>
              <li>
                <strong className="text-text-primary">Permissions and data minimisation:</strong> We
                request only the Meta platform permissions required to operate these features (e.g. page
                messaging, leads retrieval) and do not request or use permissions beyond that scope.
              </li>
              <li>
                <strong className="text-text-primary">No data shared back for unrelated purposes:</strong>
                {' '}We do not sell, rent, or share the personal information we receive through Meta
                Platforms with third parties for their own marketing purposes.
              </li>
            </ul>
            <p>
              You can also manage how Meta itself uses your information through your Facebook/Instagram
              account settings and Meta&rsquo;s own
              {' '}<a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className="text-accent-gold hover:underline">Privacy Policy</a>.
            </p>
          </Section>

          <Section title="5. Cookies, Pixels & Advertising Technologies">
            <p>Our website uses the following tracking technologies to measure performance and improve our advertising:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong className="text-text-primary">Google Tag Manager / Google Analytics / Google Ads</strong> — to measure site traffic, page performance, and ad conversions (e.g. WhatsApp click conversions).</li>
              <li><strong className="text-text-primary">Meta Pixel</strong> — to measure ad performance (PageView, ViewContent, Lead, Contact events) and to build and refine advertising audiences on Facebook and Instagram.</li>
              <li><strong className="text-text-primary">Functional cookies</strong> — to remember basic site preferences and support core website functionality.</li>
            </ul>
            <p>
              You can control cookies through your browser settings, and you can opt out of personalised
              advertising via your
              {' '}<a href="https://www.facebook.com/adpreferences/ad_settings" target="_blank" rel="noopener noreferrer" className="text-accent-gold hover:underline">Facebook ad preferences</a>
              {' '}or
              {' '}<a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-accent-gold hover:underline">Google Ads settings</a>.
              Disabling cookies may affect how parts of the site work.
            </p>
          </Section>

          <Section title="6. How We Share Information">
            <p>We share information only where necessary to operate our business:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong className="text-text-primary">Service providers</strong> — hosting (Vercel), CRM/lead management tools, messaging and automation platforms, and analytics/advertising platforms (Google, Meta), each bound to use data only to provide their service to us.</li>
              <li><strong className="text-text-primary">Meta &amp; Google</strong> — as described in Sections 4 and 5, for advertising delivery, attribution, and conversion measurement.</li>
              <li><strong className="text-text-primary">Legal and safety</strong> — where required by law, court order, or to protect the rights, property, or safety of {BRAND_NAME_SHORT}, our customers, or others.</li>
            </ul>
            <p>We do not sell your personal information to anyone.</p>
          </Section>

          <Section title="7. Data Retention">
            <p>
              We retain enquiry, booking, and messaging data for as long as needed to respond to your
              enquiry, deliver our services, maintain your vehicle&rsquo;s service history, and meet our
              accounting and legal obligations. Where data was received via a Meta Lead Ad and you do not
              proceed with a booking, we retain it only long enough to complete reasonable follow-up,
              after which it is deleted or anonymised.
            </p>
          </Section>

          <Section title="8. Data Security">
            <p>
              We use reasonable technical and organisational measures — including access controls, secure
              hosting, and restricted internal access — to protect your information against unauthorised
              access, alteration, disclosure, or destruction. No method of transmission or storage is
              100% secure, but we work to protect your data at every stage of handling it.
            </p>
          </Section>

          <Section title="9. Your Rights & Choices">
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>You can ask us what personal information we hold about you, request a copy of it, or ask us to correct or delete it.</li>
              <li>You can opt out of WhatsApp, SMS, email, or Instagram/Messenger follow-ups at any time by replying &ldquo;STOP&rdquo; or telling us directly — we will honour the request promptly.</li>
              <li>You can withdraw consent for marketing communications without affecting service you have already booked.</li>
            </ul>
            <p>
              To exercise any of these rights, contact us using the details in Section 12 — we will
              respond within a reasonable time.
            </p>
          </Section>

          <Section title="10. Children's Privacy">
            <p>
              Our Service is intended for adults seeking automotive care services and is not directed at
              children under 18. We do not knowingly collect personal information from children. If you
              believe a child has provided us with personal information, contact us and we will delete it.
            </p>
          </Section>

          <Section title="11. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices,
              technologies, legal requirements, or Meta/Google platform policies. The &ldquo;Last
              updated&rdquo; date at the top of this page indicates when it was last revised. Material
              changes will be reflected on this page before they take effect.
            </p>
          </Section>

          <Section title="12. Contact Us">
            <p>If you have questions about this Privacy Policy or how we handle your information, reach out to:</p>
            <ul className="space-y-1.5">
              <li><strong className="text-text-primary">{BUSINESS_NAME}</strong></li>
              <li>{ADDRESS_FULL}</li>
              <li>Phone / WhatsApp: {PHONE_DISPLAY} (WhatsApp: +91 {WHATSAPP_DIGITS})</li>
              <li>
                Email:{' '}
                <a href={mailtoHref('Privacy Policy Query')} className="text-accent-gold hover:underline">
                  {SALE_EMAIL}
                </a>
              </li>
            </ul>
          </Section>

        </div>
      </SectionWrapper>
    </>
  )
}

export default PrivacyPolicy
