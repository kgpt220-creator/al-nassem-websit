import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/logo.png";

const navLinks = [
  { href: "#home", label: "الرئيسية", id: "home" },
  { href: "#services", label: "خدماتنا", id: "services" },
  { href: "#why-us", label: "لماذا نحن؟", id: "why-us" },
  { href: "#about", label: "عن الشركة", id: "about" },
  { href: "#testimonials", label: "آراء العملاء", id: "testimonials" },
  { href: "#faq", label: "الأسئلة الشائعة", id: "faq" },
  { href: "#contact", label: "تواصل معنا", id: "contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open("https://wa.me/96877477451", "_blank");
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass border-b border-border/50 shadow-sm"
            : "bg-transparent"
        }`}
        role="navigation"
        aria-label="القائمة الرئيسية"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
              data-testid="link-home-logo"
              aria-label="الصفحة الرئيسية - النسيم العالمية"
            >
              <motion.img
                src={logoImage}
                alt="شعار النسيم العالمية"
                className="h-12 w-auto"
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <div className="flex flex-col items-end">
                <span className="text-lg font-bold text-foreground leading-tight" data-testid="text-company-name">
                  النسيم العالمية
                </span>
                <span className="text-xs text-muted-foreground" data-testid="text-company-name-en">
                  Al Nassem International
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-md"
                  whileHover={{ y: -1 }}
                  data-testid={`link-nav-${link.id}`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                onClick={handleWhatsApp}
                className="gap-2"
                data-testid="button-cta-navbar"
                aria-label="تواصل الآن عبر الواتساب"
              >
                <Phone className="w-4 h-4" />
                تواصل الآن
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label={isMobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="القائمة المنسدلة"
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-card border-r border-border shadow-2xl"
            >
              <div className="p-6 pt-8">
                {/* Mobile Logo */}
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
                  <img
                    src={logoImage}
                    alt="شعار النسيم العالمية"
                    className="h-10 w-auto"
                  />
                  <div className="flex flex-col items-end">
                    <span className="text-base font-bold text-foreground">النسيم العالمية</span>
                    <span className="text-xs text-muted-foreground">Al Nassem International</span>
                  </div>
                </div>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-3 text-base font-medium text-foreground hover:bg-muted rounded-md transition-colors text-right"
                      onClick={() => setIsMobileMenuOpen(false)}
                      data-testid={`link-mobile-nav-${link.id}`}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>
                <div className="mt-8 pt-6 border-t border-border">
                  <Button
                    onClick={handleWhatsApp}
                    className="w-full gap-2"
                    data-testid="button-mobile-cta"
                    aria-label="تواصل الآن عبر الواتساب"
                  >
                    <Phone className="w-4 h-4" />
                    تواصل الآن
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
