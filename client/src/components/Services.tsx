import { motion } from "framer-motion";
import { 
  FileText, 
  Briefcase, 
  Plane, 
  Hotel, 
  Building2, 
  Building,
  ArrowLeft 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: FileText,
    title: "تلخيص وإنجاز المعاملات الحكومية",
    description: "ننجز معاملاتك الحكومية بسرعة ودقة، مع متابعة مستمرة حتى التسليم النهائي.",
    id: "gov-services",
  },
  {
    icon: Briefcase,
    title: "خدمات رجال الأعمال",
    description: "حلول متكاملة لرجال الأعمال تشمل تنسيق المواعيد وإنهاء الإجراءات الرسمية.",
    id: "business-services",
  },
  {
    icon: Plane,
    title: "حجوزات VIP للطيران والسفر",
    description: "حجوزات فاخرة لكبار الشخصيات مع خدمة استقبال وتوديع مميزة.",
    id: "vip-travel",
  },
  {
    icon: Hotel,
    title: "تنسيق السفر الشامل",
    description: "حجوزات فنادق راقية، تأشيرات سفر، استقبال مطار، وتنسيق كامل لرحلتك.",
    id: "travel-coordination",
  },
  {
    icon: Building2,
    title: "خدمات العقارات",
    description: "تلخيص معاملات عقارية، بيع وشراء، توثيق رسمي، ومتابعة إجراءات التسجيل.",
    id: "real-estate",
  },
  {
    icon: Building,
    title: "خدمات الشركات",
    description: "فتح وتعديل السجلات التجارية، متابعة الملفات، وإنهاء كافة الإجراءات الرسمية.",
    id: "corporate-services",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export function Services() {
  const handleWhatsApp = (serviceName: string) => {
    const message = encodeURIComponent(`السلام عليكم، كيف الحال؟\nحابب أطلب خدمة: ${serviceName}`);
    window.open(`https://wa.me/96877477451?text=${message}`, "_blank");
  };

  return (
    <section id="services" className="py-24 bg-muted/30" aria-label="خدماتنا">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-services-badge">
            خدماتنا
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-services-heading">
            حلول متكاملة لجميع احتياجاتك
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-description">
            نقدم مجموعة شاملة من الخدمات المصممة خصيصاً لتلبية متطلبات رجال الأعمال وكبار الشخصيات
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card 
                className="group relative p-8 h-full hover:shadow-lg transition-all duration-500 border-border/50 bg-card/80 backdrop-blur-sm overflow-visible text-right"
                data-testid={`card-service-${service.id}`}
              >
                {/* Icon */}
                <div className="mb-6 flex justify-end">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <service.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors" data-testid={`text-service-title-${service.id}`}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-service-desc-${service.id}`}>
                  {service.description}
                </p>

                {/* CTA */}
                <Button
                  variant="ghost"
                  className="gap-2 p-0 h-auto text-primary hover:bg-transparent hover:gap-3 transition-all"
                  onClick={() => handleWhatsApp(service.title)}
                  data-testid={`button-service-${service.id}`}
                  aria-label={`اطلب خدمة ${service.title}`}
                >
                  اطلب الخدمة
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
