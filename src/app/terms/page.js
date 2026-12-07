export const metadata = {
  title: 'Terms of Service - AIWatcher',
  description: 'AIWatcher Terms of Service. Please read and agree to these terms before using the service.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-5">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            Terms of Service
          </h1>
          <p className="text-white/60">Please read and agree to these terms before using the service</p>
        </header>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8">
          <div className="prose prose-invert max-w-none text-white/70 space-y-6">
            <p className="text-white/50 text-sm">Last updated: January 1, 2024</p>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
              <p>Welcome to AIWatcher! Please read these Terms of Service carefully before using the service. By using the service, you confirm that you have fully read, understood, and agree to be bound by all of these terms.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">2. Our Services</h2>
              <p>AIWatcher provides the following services:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Daily AI news and trending-topic coverage</li>
                <li>An AI tool directory, guides, and prompt libraries</li>
                <li>AI model comparisons and productivity generators</li>
                <li>AI finance insights and interactive AI games</li>
              </ul>
              <p className="mt-3">We reserve the right to modify, suspend, or discontinue some or all of the services at any time.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">3. Acceptable Use</h2>
              <p>When using the service, you must not:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Violate any laws, regulations, or public order and morals</li>
                <li>Infringe on the legitimate rights and interests of others</li>
                <li>Distribute malicious code, viruses, or other harmful programs</li>
                <li>Attempt to gain unauthorized access to the service</li>
                <li>Engage in any activity that could disrupt the normal operation of the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">4. Intellectual Property</h2>
              <p>The intellectual property rights in the service and its content (including but not limited to text, images, icons, and code) belong to us. You may not copy, modify, distribute, or use this content without authorization.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">5. Disclaimer</h2>
              <p>The service is provided &quot;as is&quot;. We make no express or implied warranties regarding:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>The continuity or availability of the service</li>
                <li>The accuracy or reliability of any results</li>
                <li>The service being free of errors or viruses</li>
              </ul>
              <p className="mt-3">In no event shall we be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">6. Entertainment &amp; Informational Purposes</h2>
              <p>The interactive games and quizzes on this service (such as the AI Replacement Quiz and the Turing Test) are for entertainment purposes only and do not constitute any form of prediction, advice, or assessment. AI finance content is for informational purposes only and does not constitute investment advice. All results are for reference only and should not be used as the basis for major decisions.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">7. Third-Party Links</h2>
              <p>The service may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of those sites. You visit them at your own risk.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">8. Changes to These Terms</h2>
              <p>We reserve the right to modify these terms at any time. Updated terms will be posted on this page. Your continued use of the service constitutes acceptance of the revised terms.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">9. Termination</h2>
              <p>We may terminate your access to the service at any time without prior notice. Rights and obligations accrued before termination remain enforceable by both parties.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">10. Governing Law</h2>
              <p>These terms are governed by the laws of the People&apos;s Republic of China. Any dispute shall be resolved through negotiation; if negotiation fails, either party may file a lawsuit with the people&apos;s court at the defendant&apos;s domicile.</p>
            </section>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <a href="/privacy" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            ← Privacy Policy
          </a>
          <a href="/about" className="inline-block px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
            Back to About →
          </a>
        </div>
      </div>
    </div>
  )
}