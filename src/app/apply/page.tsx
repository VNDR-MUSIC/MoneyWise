import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ApplyForm } from '@/components/apply-form';

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-secondary">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-extrabold tracking-tight">
                Become a MoneyWise Partner
              </CardTitle>
              <CardDescription className="mt-2 text-lg">
                Fill out the application below to start using our platform for your organization.
                We'll review your application and contact you to discuss your use case, pricing, and onboarding.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ApplyForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
