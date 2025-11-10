import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ApplyForm } from '@/components/apply-form';

export default function ApplyPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-extrabold tracking-tight">
                Apply to be a MoneyWise Partner
              </CardTitle>
              <CardDescription className="mt-2 text-lg">
                Fill out the application below to begin the onboarding process for your organization.
                We'll review your application and contact you to discuss your use case, pricing, and next steps.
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
