import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/logo.png";

const quickLinks = [
  { href: "#home", label: "الرئيسية", id: "home" },
  { href: "#services", label: "خدماتنا", id: "services" },
  { href: "#why-us", label: "لماذا نحن؟", id: "why-us" },
  { href: "#faq", label: "الأسئلة الشائعة", id: "faq" },
  { href: "#contact", label: "تواصل معنا", id: "contact" },
];

const services = [
  { name: "المعاملات الحكومية", id: "gov" },
  { name: "خدمات رجال الأعمال", id: "business" },
  { name: "حجوزات VIP", id: "vip" },
  { name: "تنسيق السفر", id: "travel" },
  { name: "خدمات العقارات", id: "realestate" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/96877477451", "_blank");
  };

  return (
    <footer className="bg-foreground text-background" role="contentinfo">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1 text-right">
            <div className="mb-6 flex items-center gap-3 justify-end">
              <div className="flex flex-col items-end">
                <h3 className="text-xl font-bold text-background mb-1" data-testid="text-footer-company">
                  النسيم العالمية
                </h3>
                <p className="text-sm text-background/60" data-testid="text-footer-company-en">
                  Al Nassem International
                </p>
              </div>
              <img
                src={logoImage}
                alt="شعار النسيم العالمية"
                className="h-12 w-auto brightness-0 invert opacity-90"
              />
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6" data-testid="text-footer-description">
              شركة عمانية متخصصة في تلخيص المعاملات الحكومية وخدمات رجال الأعمال
              وحجوزات كبار الشخصيات.
            </p>
            <div className="text-right">
              <div className="flex items-center gap-2 text-sm text-background/60 justify-end mb-1">
                <span data-testid="text-footer-location">فندق ومنتجع البلازا صلالة عمان</span>
                <MapPin className="w-4 h-4" />
              </div>
              <a 
                href="https://maps.app.goo.gl/U2PxnT9W13XXLZS66?g_st=awb"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-background/50 hover:text-background transition-colors"
                data-testid="link-footer-location"
              >
                اضغط هنا للوصول الى موقع مكتبنا
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-right">
            <h4 className="text-base font-bold text-background mb-6" data-testid="text-footer-links-title">
              روابط سريعة
            </h4>
            <nav aria-label="روابط سريعة">
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-background/70 hover:text-background transition-colors"
                      data-testid={`link-footer-${link.id}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Services */}
          <div className="text-right">
            <h4 className="text-base font-bold text-background mb-6" data-testid="text-footer-services-title">
              خدماتنا
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <span className="text-sm text-background/70" data-testid={`text-footer-service-${service.id}`}>
                    {service.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h4 className="text-base font-bold text-background mb-6" data-testid="text-footer-contact-title">
              تواصل معنا
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+96877477451"
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors justify-end"
                data-testid="link-footer-phone"
                aria-label="اتصل بنا على +968 7747 7451"
              >
                <span dir="ltr">+968 7747 7451</span>
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={handleWhatsApp}
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors w-full justify-end"
                data-testid="button-footer-whatsapp"
                aria-label="تواصل معنا عبر الواتساب"
              >
                <span>واتساب</span>
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/60 text-center sm:text-right" data-testid="text-copyright">
              © {new Date().getFullYear()} شركة النسيم العالمية للأعمال المتكاملة ش.ش.و
              جميع الحقوق محفوظة.
            </p>
            <nav className="flex items-center gap-4 text-sm text-background/60" aria-label="روابط قانونية">
              <a href="#" className="hover:text-background transition-colors" data-testid="link-privacy">
                سياسة الخصوصية
              </a>
              <a href="#" className="hover:text-background transition-colors" data-testid="link-terms">
                الشروط والأحكام
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed bottom-6 left-6 z-50"
      >
        <Button
          size="icon"
          onClick={scrollToTop}
          className="rounded-full shadow-lg"
          data-testid="button-back-to-top"
          aria-label="العودة إلى أعلى الصفحة"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      </motion.div>
    </footer>
  );
}
