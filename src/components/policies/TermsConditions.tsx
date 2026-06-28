import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const TermsConditions = () => {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <Card className="rounded-3xl border-0 shadow-lg">
          <CardContent className="p-6 md:p-10">
            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-tight">
                Terms & Conditions
              </h1>

              <p className="mt-4 text-muted-foreground leading-7">
                Welcome to <span className="font-semibold">OrbitNexa</span>. By
                accessing and using our website and services, you agree to the
                following Terms & Conditions.
              </p>
            </div>

            <Separator className="my-8" />

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold">
                  1. Website Usage
                </h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  You agree to use this website only for lawful purposes and in
                  a manner that does not infringe the rights of others.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  2. Intellectual Property
                </h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  All content, logos, graphics, and materials on this website
                  are the property of OrbitNexa unless otherwise stated.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  3. Service Availability
                </h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  We reserve the right to modify or discontinue our services at
                  any time without prior notice.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  4. Limitation of Liability
                </h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  OrbitNexa shall not be liable for any damages resulting from
                  the use of our website or services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">5. External Links</h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  Our website may contain links to third-party websites. We are
                  not responsible for their content or privacy practices.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  6. Changes to Terms
                </h2>

                <p className="mt-4 text-muted-foreground leading-7">
                  We may revise these Terms & Conditions at any time without
                  prior notice.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  7. Contact Information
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

export default TermsConditions;