import Header from "../components/header";
import Footer from "../components/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
        <h1 className="mb-10 font-serif text-4xl font-medium text-foreground">
          Privacy Policy
        </h1>
        <div className="space-y-8 text-sm leading-relaxed text-stone-500">
          <PolicySection title="1. Introduction">
            Gutenberg PBC (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
            respects your privacy. This Privacy Policy explains how we collect,
            use, disclose, and safeguard your information when you visit our
            website and use our services.
          </PolicySection>

          <PolicySection title="2. Information We Collect">
            We may collect personal information that you voluntarily provide,
            including your name, email address, company name, and any other
            information you choose to provide when signing up for our waitlist
            or contacting us.
          </PolicySection>

          <PolicySection title="3. How We Use Your Information">
            We use the information we collect to communicate with you about our
            products and services, respond to your inquiries, improve our
            website and services, and comply with legal obligations.
          </PolicySection>

          <PolicySection title="4. Cookies">
            We use cookies and similar tracking technologies to track activity
            on our website and improve your experience. You can instruct your
            browser to refuse all cookies or to indicate when a cookie is being
            sent.
          </PolicySection>

          <PolicySection title="5. Data Sharing">
            We do not sell your personal information. We may share your data
            with trusted third-party service providers who assist us in
            operating our website and conducting our business, so long as those
            parties agree to keep this information confidential.
          </PolicySection>

          <PolicySection title="6. Data Retention">
            We retain your personal information only for as long as necessary
            to fulfill the purposes outlined in this policy, unless a longer
            retention period is required by law.
          </PolicySection>

          <PolicySection title="7. Your Rights">
            Depending on your location, you may have the right to access,
            correct, or delete your personal information. To exercise these
            rights, please contact us at michael@gutenberg.ai.
          </PolicySection>

          <PolicySection title="8. Changes to This Policy">
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new policy on this page.
          </PolicySection>

          <PolicySection title="9. Contact Us">
            If you have questions about this Privacy Policy, please contact us
            at michael@gutenberg.ai.
          </PolicySection>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold text-foreground">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
