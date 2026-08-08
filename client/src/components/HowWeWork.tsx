import { motion } from "framer-motion";
import { MessageCircle, ClipboardList, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "تواصل معنا",
    description: "تواصل معنا عبر الهاتف أو الواتساب وأخبرنا بمتطلباتك.",
    id: "step-contact",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "نحدد المطلوب ونبدأ التنفيذ",
    description: "نراجع طلبك ونحدد الخطوات اللازمة ونبدأ العمل فوراً.",
    id: "step-execute",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "تسليم سريع مع متابعة",
    description: "ننجز المعاملة ونسلمها لك مع متابعة حتى الإنهاء الكامل.",
    id: "step-deliver",
  },
];

export function HowWeWork() {
  return (
    <section id="how-we-work" className="py-24 bg-muted/30" aria-label="كيف نعمل">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-howwework-badge">
            كيف نعمل؟
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-howwework-heading">
            ثلاث خطوات بسيطة
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-howwework-description">
            إنجاز معاملاتك أسهل مما تتصور
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-l from-primary/20 via-primary/40 to-primary/20 -translate-y-1/2" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
                data-testid={step.id}
              >
                {/* Card */}
                <div className="relative bg-card rounded-3xl p-8 border border-border/50 shadow-sm text-right">
                  {/* Number badge */}
                  <div className="absolute -top-4 right-8 px-4 py-1 bg-primary text-primary-foreground text-sm font-bold rounded-full" data-testid={`text-${step.id}-number`}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mb-6 pt-4 flex justify-end">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10">
                      <step.icon className="w-8 h-8 text-primary" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`text-${step.id}-title`}>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-${step.id}-desc`}>
                    {step.description}
                  </p>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4" aria-hidden="true">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-primary/40 to-primary/20" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
