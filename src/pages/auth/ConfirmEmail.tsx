import { Card } from "@/components/ui/card";
import { MailCheck } from "lucide-react";

const ConfirmEmailPage = () => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 bg-card/95 backdrop-blur-sm shadow-elegant text-center">
        <div className="flex flex-col items-center gap-4">
          <MailCheck className="h-16 w-16 text-green-500" />
          <h1 className="text-2xl font-bold">Confirm Your Email</h1>
          <p className="text-muted-foreground">
            We've sent a confirmation link to your email address. Please click the link to complete your registration.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            If you don't see the email, please check your spam folder.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ConfirmEmailPage;
