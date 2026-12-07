export const metadata = {
  title: 'Privacy Policy - AIWatcher',
  description: 'AIWatcher Privacy Policy — how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            Privacy Policy
          </h1>
          <p className="text-white/60">How we protect your personal information</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
          <div className="prose prose-invert max-w-none text-white/70 space-y-6">
            <p className="text-white/50 text-sm">Last updated: January 1, 2024</p>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Information you provide voluntarily (such as your name and contact details)</li>
                <li>Information collected automatically when you use the service (such as browsing history and IP address)</li>
                <li>Information shared by third-party platforms</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. How We Use Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Provide and maintain our services</li>
                <li>Improve and optimize the user experience</li>
                <li>Send you relevant information and updates</li>
                <li>Comply with legal and regulatory requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Information Security</h2>
              <p>We use a range of security measures to protect your personal information, including data encryption and secure storage. However, please note that no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Information Sharing</h2>
              <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>With your explicit consent</li>
                <li>To comply with laws and regulations</li>
                <li>To protect the rights, property, and safety of us or our users</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Cookies</h2>
              <p>We use cookies to improve your experience. You can refuse cookies through your browser settings, but this may affect the functionality of some features.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Children&apos;s Privacy</h2>
              <p>Our services are not intended for minors under the age of 18. If we discover that we have collected personal information from a minor, we will delete it.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. When we do, we will notify you through an announcement on the site or by email.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us using the contact information at the bottom of the page.</p>
            </section>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <a href="/about" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            ← Back to About
          </a>
          <a href="/terms" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            Terms of Service →
          </a>
        </div>
      </div>
    </div>
  )
}