import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-4xl">
          <CardHeader>
            <CardTitle className="text-3xl font-extrabold tracking-tight">Terms of Service</CardTitle>
            <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none dark:prose-invert">
            <p>
              Welcome to MoneyWise. These Terms of Service ("Terms") govern your access to and use of the MoneyWise platform, including any content, functionality, and services offered on or through our website.
            </p>
             <p className="border-t pt-4 mt-4 font-bold text-destructive">
                Disclaimer: This is a template and not legal advice. You should consult with a legal professional to ensure these terms are complete and compliant for your specific needs.
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By creating an account and using the platform, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you may not use the platform.
            </p>

            <h2>2. Description of Service</h2>
            <p>
              MoneyWise provides a platform for financial literacy and rewards program management through the use of a virtual currency, VSD tokens ("VSD"). The platform is designed for use by educational institutions, parents, and corporations ("Partners") to manage groups of end-users (e.g., students, children, employees).
            </p>

            <h2>3. VSD Tokens</h2>
            <p>
              VSD tokens are a virtual currency confined to the MoneyWise platform. They are not real money and have no monetary value outside of the services provided. Partners may, at their own discretion, assign real-world value or allow redemption of VSD for goods, services, or cash, but MoneyWise is not a party to such transactions and is not responsible for them. Partners are responsible for managing the allocation and withdrawal of VSD within their private groups.
            </p>

            <h2>4. User Roles and Responsibilities</h2>
            <ul>
              <li>
                <strong>Super Admin:</strong> Manages the overall platform, including onboarding new Partners and overseeing the entire system.
              </li>
              <li>
                <strong>Partners (Sub-Admins):</strong> Administrators of private groups (e.g., teachers, parents). Partners are responsible for managing their users, distributing VSD, defining rewards, and approving withdrawal requests. You agree not to misuse your administrative privileges.
              </li>
              <li>
                <strong>End-Users:</strong> Participants within a Partner's group. You agree to use the platform for its intended educational or incentive-based purposes.
              </li>
            </ul>

            <h2>5. Account Security</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
            </p>

            <h2>6. Prohibited Activities</h2>
            <p>
              You agree not to use the platform for any unlawful purpose or to engage in any activity that could harm the platform, its users, or its reputation. This includes, but is not limited to, attempting to hack or exploit the system, creating fraudulent transactions, or harassing other users.
            </p>

            <h2>7. Termination</h2>
            <p>
              We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
            </p>
            
            <h2>8. Limitation of Liability</h2>
            <p>
              In no event shall MoneyWise, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
            </p>
            
            <h2>9. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.
            </p>
            
            <h2>Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at: <a href="mailto:support@moneywise.example.com">support@moneywise.example.com</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
