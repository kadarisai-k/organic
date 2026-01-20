import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  HelpCircle,
  Send
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const cropOptions = [
  "Rice",
  "Cotton",
  "Maize",
  "Vegetables",
  "Fruits",
  "Cereals",
  "Pulses",
  "Ornamentals"
];

const issueOptions = [
  "Pest Infestation",
  "Fungal Disease",
  "Leaf Problems",
  "Growth Issues",
  "Fruit Problems",
  "Root Issues"
];

const faqs = [
  {
    q: "What areas do you deliver to?",
    a: "We deliver across all states in India."
  },
  {
    q: "Do you offer bulk discounts?",
    a: "Yes, discounts are available for bulk orders."
  },
  {
    q: "Can I become a dealer?",
    a: "Yes, contact us through this form."
  }
];

const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    crop: "",
    issue: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Valid 10-digit phone required";
    if (!formData.location.trim()) newErrors.location = "Location required";
    if (!formData.crop) newErrors.crop = "Select a crop";
    if (!formData.issue) newErrors.issue = "Select an issue";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));

    // 🔹 SAVE TO LOCAL STORAGE
    const stored = localStorage.getItem("contact_enquiries");
    const enquiries = stored ? JSON.parse(stored) : [];

    enquiries.push({
      ...formData,
      submittedAt: new Date().toISOString()
    });

    localStorage.setItem("contact_enquiries", JSON.stringify(enquiries));

    setIsSubmitting(false);

    toast({
      title: "Enquiry Submitted",
      description: "Your details have been saved successfully."
    });

    setFormData({
      name: "",
      phone: "",
      location: "",
      crop: "",
      issue: "",
      message: ""
    });
  };

  return (
    <div className="section-padding container-custom">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* CONTACT INFO */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

          <div className="space-y-5 mb-8">
            <InfoRow icon={Phone} title="Phone">
              <p>+91 9848236111, 9848236222,</p>
              <p> 9052023444, 9948032555,</p>
              <p>9010965666, 9581566777</p>
            </InfoRow>

            <InfoRow icon={Mail} title="Email">
              <p>NikhitaKisanSevaKendra@organics.com</p>
              <p>support@nikhithaorganics.com</p>
            </InfoRow>

            <InfoRow icon={MapPin} title="Address">
              <p>Nutan Kal Road, Bandamadaram (Village),</p>
              <p>Medchal (Mandal), Medchal (District),</p>
              <p> Hyderabad, Telangana – 501401</p>
            </InfoRow>
          </div>

          <a
            href="https://wa.me/919848236111"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full bg-green-600 hover:bg-green-700 rounded-full py-6">
              <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
            </Button>
          </a>

          {/* GOOGLE MAP */}
          <div className="rounded-2xl overflow-hidden border border-border mt-8 h-80">
            <iframe
              src="https://www.google.com/maps?q=Nikita%20kisan%20seva%20kendra&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="card-organic p-8">
          <h2 className="text-2xl font-bold mb-2">Send Enquiry</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              placeholder="Your Name *"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <Input
              placeholder="Phone Number *"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />

            <Input
              placeholder="Location *"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
            />

            <Select
              value={formData.crop}
              onValueChange={(v) =>
                setFormData({ ...formData, crop: v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Crop" />
              </SelectTrigger>
              <SelectContent>
                {cropOptions.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={formData.issue}
              onValueChange={(v) =>
                setFormData({ ...formData, issue: v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Issue" />
              </SelectTrigger>
              <SelectContent>
                {issueOptions.map((i) => (
                  <SelectItem key={i} value={i}>
                    {i}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Textarea
              placeholder="Message (optional)"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />

            <Button
              type="submit"
              className="w-full rounded-full py-6"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : (
                <>
                  <Send className="w-4 h-4 mr-2" /> Submit Enquiry
                </>
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-20 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-6 h-6 text-primary" /> FAQs
        </h2>

        <Accordion type="single" collapsible>
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default Contact;

/* ---------------- Helper Component ---------------- */

const InfoRow = ({ icon: Icon, title, children }: any) => (
  <div className="flex gap-4">
    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
      <Icon className="w-5 h-5 text-primary" />
    </div>
    <div>
      <p className="font-semibold">{title}</p>
      <p className="text-muted-foreground">{children}</p>
    </div>
  </div>
);
