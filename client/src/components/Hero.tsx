import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/logo.png";

export function Hero() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("السلام عليكم، كيف الحال؟\nحابب أستفسر عن خدماتكم");
    window.open(`https://wa.me/96877477451?text=${message}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      aria-label="القسم الرئيسي"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Logo Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <motion.img
              src={logoImage}
              alt="شعار النسيم العالمية"
              className="h-28 sm:h-36 lg:h-44 w-auto mx-auto drop-shadow-2xl"
              animate={{ 
                y: [0, -10, 0],
                rotateZ: [0, 2, 0, -2, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary" data-testid="text-hero-badge">
                شركة عمانية معتمدة
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6"
            data-testid="text-hero-heading"
          >
            <span className="block">ننجز معاملاتك</span>
            <span className="block gradient-text">بثقة واحترافية</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            data-testid="text-hero-description"
          >
            شركة النسيم العالمية للأعمال المتكاملة - متخصصون في تلخيص المعاملات الحكومية 
            وخدمات رجال الأعمال وحجوزات كبار الشخصيات، بسرعة ودقة وخصوصية عالية.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              onClick={handleWhatsApp}
              className="gap-2 px-8 py-6 text-base"
              data-testid="button-hero-request"
              aria-label="اطلب خدمة الآن عبر الواتساب"
            >
              اطلب خدمة الآن
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="px-8 py-6 text-base"
              data-testid="button-hero-services"
            >
              <a href="#services" aria-label="استعرض الخدمات المتاحة">استعرض الخدمات</a>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2" data-testid="text-trust-247">
              <div className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" />
              <span>خدمة على مدار الساعة</span>
            </div>
            <div className="flex items-center gap-2" data-testid="text-trust-privacy">
              <div className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              <span>سرية تامة</span>
            </div>
            <div className="flex items-center gap-2" data-testid="text-trust-fast">
              <div className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
              <span>إنجاز سريع</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#services"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid="link-scroll-down"
          aria-label="انتقل إلى قسم الخدمات"
        >
          <span className="text-xs">اكتشف المزيد</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-2" aria-hidden="true">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-current rounded-full"
            />
          </div>
        </motion.a>
      </motion.div>
    </section>
  );
}
