import { motion } from "framer-motion";
import { 
  Zap, 
  Shield, 
  CheckCircle2, 
  MapPin, 
  Crown, 
  Layers 
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "سرعة التنفيذ",
    description: "ننجز المعاملات في أقصر وقت ممكن مع الحفاظ على الجودة والدقة.",
    id: "speed",
  },
  {
    icon: Shield,
    title: "خصوصية عالية",
    description: "نحافظ على سرية تامة لجميع بيانات ومعاملات عملائنا.",
    id: "privacy",
  },
  {
    icon: CheckCircle2,
    title: "متابعة دقيقة",
    description: "نتابع كل خطوة من خطوات المعاملة ونبقيك على اطلاع دائم.",
    id: "tracking",
  },
  {
    icon: MapPin,
    title: "خبرة محلية",
    description: "معرفة عميقة بالإجراءات والأنظمة داخل سلطنة عمان.",
    id: "local",
  },
  {
    icon: Crown,
    title: "خدمة VIP",
    description: "معاملة خاصة لكبار الشخصيات مع أولوية في التنفيذ.",
    id: "vip",
  },
  {
    icon: Layers,
    title: "حلول متكاملة",
    description: "جميع الخدمات التي تحتاجها في مكان واحد.",
    id: "complete",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden" aria-label="لماذا نحن">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-l from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-l from-transparent via-border to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-whyus-badge">
            لماذا النسيم؟
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-whyus-heading">
            نقاط قوتنا التنافسية
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-whyus-description">
            نتميز بمجموعة من الخصائص التي تجعلنا الخيار الأمثل لإنجاز معاملاتك
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              className="group flex gap-4 p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 flex-row-reverse text-right"
              data-testid={`feature-${feature.id}`}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-2" data-testid={`text-feature-title-${feature.id}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${feature.id}`}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
