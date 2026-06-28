import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const PrivacyPolicy = () => {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <Card className="rounded-3xl border-0 shadow-lg">
          <CardContent className="p-6 md:p-10">
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight">
                Privacy Policy
              </h1>

              <p className="mt-4 text-muted-foreground leading-7">
                Welcome to <span className="font-semibold">OrbitNexa</span>.
                Your privacy is important to us. This Privacy Policy explains
                how we collect, use, and protect your information when you use
                our website and services.
              </p>
            </div>

            <Separator className="my-8" />

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold">
                  1. Information We Collect
                </h2>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>Name and contact details</li>
                  <li>Email address and phone number</li>
                  <li>Business information</li>
                  <li>Website enquiry information</li>
                  <li>Information submitted through forms</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  2. How We Use Information
                </h2>

                <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                  <li>To provide and improve our services</li>
                  <li>To respond to support requests</li>
                  <li>To send updates and important notifications</li>
                  <li>To improve website performance and user experience</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">3. Data Protection</h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  We implement industry-standard security measures to protect
                  your personal data against unauthorized access, disclosure, or
                  misuse.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  4. Third-Party Services
                </h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  We may use trusted third-party tools and services for hosting,
                  analytics, and communication purposes.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">5. Cookies</h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  Our website may use cookies to enhance your browsing
                  experience and analyze website traffic.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  6. Contact Information
                </h2>

                <div className="mt-4 rounded-2xl border bg-muted/40 p-6">
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      <span className="font-semibold text-foreground">
                        Our Office:
                      </span>
                      <br />
                      Vidhan Parisad Colony,
                      <br />
                      Bhootnath Road,
                      <br />
                      Patna, Bihar - 800026
                    </p>

                    <p>
                      <span className="font-semibold text-foreground">
                        Phone:
                      </span>{" "}
                      +91-8789315794
                    </p>

                    <p>
                      <span className="font-semibold text-foreground">
                        Email:
                      </span>{" "}
                      info@orbitnexa.in
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            <p className="text-sm text-muted-foreground">
              Last Updated: May 2026
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PrivacyPolicy;