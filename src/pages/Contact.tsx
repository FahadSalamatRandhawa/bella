import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="container py-16 px-4">
      <div className="max-w-4xl mx-auto animate-fade-in">
        <h1 className="text-4xl font-bold mb-8 text-center">Contact StyleHub</h1>
        <p className="text-xl text-muted-foreground mb-12 text-center">
          Need styling advice or assistance finding the perfect shoes and handbags? We're here to help!
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="hover-lift">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Our Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  StyleHub Fashion Store<br />
                  Block-A, Commercial Area<br />
                  DHA Phase 2, Lahore<br />
                  Punjab, Pakistan
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Phone Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-muted-foreground">
                  <strong>Main Store:</strong> +92 42 3587-1234
                </p>
                <p className="text-muted-foreground">
                  <strong>Customer Service:</strong> +92 300 1234567
                </p>
                <p className="text-muted-foreground">
                  <strong>WhatsApp:</strong> +92 321 9876543
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Email Addresses
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-muted-foreground">
                  <strong>General:</strong> info@stylehub.pk
                </p>
                <p className="text-muted-foreground">
                  <strong>Orders:</strong> orders@stylehub.pk
                </p>
                <p className="text-muted-foreground">
                  <strong>Support:</strong> support@stylehub.pk
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Business Hours & Additional Info */}
          <div className="space-y-6">
            <Card className="hover-lift">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Thursday:</span>
                  <span className="text-muted-foreground">10:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday:</span>
                  <span className="text-muted-foreground">2:00 PM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday:</span>
                  <span className="text-muted-foreground">10:00 AM - 11:00 PM</span>
                </div>
                <Badge variant="secondary" className="mt-2">
                  Extended hours during festivals
                </Badge>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Quick Assistance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  For styling consultations, size guidance, or product inquiries about our shoes and handbags, reach out via:
                </p>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>WhatsApp:</strong> Fastest response time (usually within minutes)
                  </p>
                  <p className="text-sm">
                    <strong>Phone:</strong> Call during business hours for instant help
                  </p>
                  <p className="text-sm">
                    <strong>Email:</strong> For detailed inquiries (24-48 hour response)
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <p className="text-center text-sm text-muted-foreground">
                  <strong>Free Delivery</strong> within Lahore for orders above PKR 5,000<br />
                  <strong>Cash on Delivery</strong> available nationwide
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}