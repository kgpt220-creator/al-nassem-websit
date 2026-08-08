import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";

const services = [
  "تلخيص المعاملات الحكومية",
  "خدمات رجال الأعمال",
  "حجوزات VIP",
  "تنسيق السفر",
  "خدمات العقارات",
  "خدمات الشركات",
  "أخرى",
];

const contactFormSchema = insertContactMessageSchema.extend({
  name: z.string().min(2, "الاسم مطلوب ويجب أن يكون حرفين على الأقل"),
  phone: z.string().min(8, "رقم الهاتف مطلوب"),
  service: z.string().min(1, "يرجى اختيار الخدمة المطلوبة"),
  message: z.string().optional().nullable(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "تم إرسال رسالتك بنجاح",
        description: "سنتواصل معك في أقرب وقت ممكن",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "حدث خطأ",
        description: "يرجى المحاولة مرة أخرى",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    contactMutation.mutate(data);
  };

  const handleCall = () => {
    window.open("tel:+96877477451", "_self");
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("السلام عليكم، كيف الحال؟\nحابب أتواصل معكم للاستفسار عن خدماتكم");
    window.open(`https://wa.me/96877477451?text=${message}`, "_blank");
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full">
            تواصل معنا
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            نحن هنا لخدمتك
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            تواصل معنا الآن وابدأ رحلتك نحو تجربة أعمال بلا تعقيدات
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <Card className="p-6 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="flex items-start gap-4 flex-row-reverse lg:flex-row">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 text-right">
                  <h3 className="font-bold text-foreground mb-1" data-testid="text-call-title">اتصل بنا</h3>
                  <p className="text-muted-foreground mb-3" dir="ltr" data-testid="text-phone-number">
                    +968 7747 7451
                  </p>
                  <Button onClick={handleCall} className="gap-2" data-testid="button-call" aria-label="اتصال مباشر">
                    <Phone className="w-4 h-4" />
                    اتصال مباشر
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="flex items-start gap-4 flex-row-reverse lg:flex-row">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1 text-right">
                  <h3 className="font-bold text-foreground mb-1" data-testid="text-whatsapp-title">واتساب</h3>
                  <p className="text-muted-foreground mb-3">
                    راسلنا على الواتساب للرد السريع
                  </p>
                  <Button
                    onClick={handleWhatsApp}
                    className="gap-2 bg-green-600 hover:bg-green-700"
                    data-testid="button-whatsapp"
                    aria-label="واتساب مباشر"
                  >
                    <MessageCircle className="w-4 h-4" />
                    واتساب مباشر
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/80 backdrop-blur-sm">
              <div className="flex items-start gap-4 flex-row-reverse lg:flex-row">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="text-right">
                  <h3 className="font-bold text-foreground mb-1" data-testid="text-location-title">الموقع</h3>
                  <p className="text-muted-foreground mb-1" data-testid="text-location">
                    فندق ومنتجع البلازا صلالة عمان
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/U2PxnT9W13XXLZS66?g_st=awb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                    data-testid="link-location"
                  >
                    اضغط هنا للوصول الى موقع مكتبنا
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 border-border/50 bg-card/80 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-foreground mb-6 text-right" data-testid="text-form-title">
                أرسل لنا رسالة
              </h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="text-right">
                        <FormLabel>الاسم الكامل *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="أدخل اسمك الكامل"
                            {...field}
                            data-testid="input-name"
                            className="text-right"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="text-right">
                        <FormLabel>رقم الهاتف *</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="مثال: +968 1234 5678"
                            {...field}
                            dir="ltr"
                            className="text-left"
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem className="text-right">
                        <FormLabel>الخدمة المطلوبة *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-service">
                              <SelectValue placeholder="اختر الخدمة" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service} value={service} data-testid={`option-service-${service}`}>
                                {service}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="text-right">
                        <FormLabel>رسالتك (اختياري)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="اكتب تفاصيل طلبك هنا..."
                            rows={4}
                            {...field}
                            value={field.value || ""}
                            data-testid="textarea-message"
                            className="text-right"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full gap-2"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit-contact"
                  >
                    {contactMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    إرسال الرسالة
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
