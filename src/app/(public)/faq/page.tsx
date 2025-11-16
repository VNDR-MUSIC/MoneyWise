import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const faqs = [
  {
    question: 'What is MoneyWise and what are VSD tokens?',
    answer: 'MoneyWise is a versatile platform designed for financial literacy education and rewards program management. VSD (Virtual School Dollar) tokens are a digital currency that exists within our platform, used to reward achievements, complete transactions, and teach financial principles in a controlled, safe environment.',
  },
  {
    question: 'Who can use the MoneyWise platform?',
    answer: 'Our platform is built for a wide range of users: Educational Institutions (K-12, colleges) wanting to teach financial literacy, parents looking to teach their children about money management, and corporations needing a robust rewards system for employee training and incentives.',
  },
  {
    question: 'How do I become a partner and get my own sub-admin dashboard?',
    answer: 'You can start by filling out our application form. Once you apply, our team will review your use case and get in touch to discuss onboarding, pricing, and setup. Approved partners receive a sub-admin dashboard, a budget of VSD tokens, and full control over their private user group.',
  },
  {
    question: 'Are VSD tokens real money? Can they be converted to cash?',
    answer: 'VSD tokens are a virtual currency and do not have a direct cash value outside the platform. However, partners (sub-admins) can define their own "cash-out" or prize-based systems. For example, a school could allow students to exchange VSD for bookstore items, or a parent could agree to exchange them for real allowance money. Users can submit withdrawal requests which admins must approve.',
  },
   {
    question: 'How do peer-to-peer (P2P) transfers with QR codes work?',
    answer: 'If enabled by your administrator, P2P transfers allow users to send VSD to each other instantly. One user displays their personal QR code from within the app, and the other user scans it to open a payment screen. They simply enter the amount and confirm. It\'s a fast and secure way to handle transactions like splitting a lunch cost or paying a friend back.',
  },
  {
    question: 'Is the platform secure?',
    answer: 'Yes. Security is a top priority. All transactions are logged, and our role-based access control ensures that users can only access information and perform actions appropriate for their role. Sub-admins have full visibility over their group, but not other groups, and the platform super-admin has oversight of the entire system.',
  },
  {
    question: 'What is the "Founding Members" program?',
    answer: 'Our "Founding Members" program is an exclusive opportunity for users to get early access to our upcoming stock market simulation feature (the VSD-X). By joining, you can help us test new features, provide valuable feedback, and shape the future of financial education on our platform. You can learn more and sign up on our Founding Members page.',
  },
  {
    question: 'What is the pricing model?',
    answer: 'Pricing is tailored to your specific use case, the number of users, and the features you require. We encourage you to fill out our application form or contact us to schedule a meeting where we can provide a detailed quote.',
  },
];


export default function FAQPage() {
  return (
    <div className="bg-background">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Find answers to common questions about the MoneyWise platform.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl bg-card p-4 sm:p-8 rounded-xl shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

           <div className="mt-16 text-center">
              <h3 className="text-2xl font-bold">Still have questions?</h3>
              <p className="mt-2 text-muted-foreground">
                  We are here to help. Contact us to learn more about how MoneyWise can fit your needs.
              </p>
              <Button size="lg" asChild className="mt-6">
                  <Link href="/apply">
                      Contact Us
                  </Link>
              </Button>
           </div>

        </div>
      </section>
    </div>
  );
}
