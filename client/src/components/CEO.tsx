import { motion } from "framer-motion";
import { Award, Users, Globe, Star } from "lucide-react";
import ceoImage from "@assets/ceo.jpeg";

const achievements = [
  { icon: Users, value: "250+", label: "عميل راضٍ", id: "clients" },
  { icon: Globe, value: "الشرق الأوسط", label: "نطاق الخدمة", id: "region" },
  { icon: Award, value: "2022", label: "سنة التأسيس", id: "founded" },
  { icon: Star, value: "VIP", label: "خدمات حصرية", id: "vip" },
];

export function CEO() {
  return (
    <section id="ceo" className="py-24 relative overflow-hidden" aria-label="المدير التنفيذي">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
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
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-ceo-badge">
            القيادة
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-ceo-heading">
            المدير التنفيذي
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-ceo-subheading">
            قيادة طموحة ورؤية واضحة نحو التميز والريادة
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* CEO Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative mx-auto max-w-md">
              {/* Decorative frame */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent rounded-3xl blur-xl" />
              
              {/* Image container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                <img
                  src={ceoImage}
                  alt="جعفر السقاف - المدير التنفيذي"
                  className="w-full h-auto object-cover aspect-[3/4]"
                  data-testid="img-ceo"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                
                {/* Name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="text-2xl font-bold text-white mb-1" data-testid="text-ceo-name">
                    جعفر السقاف
                  </h3>
                  <p className="text-white/80 text-sm" data-testid="text-ceo-title">
                    المؤسس والمدير التنفيذي
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CEO Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 text-right"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-ceo-name-large">
                  جعفر السقاف
                </h3>
                <p className="text-primary font-medium mb-6" data-testid="text-ceo-role">
                  المؤسس والمدير التنفيذي لشركة النسيم العالمية للأعمال المتكاملة
                </p>
              </div>

              <p className="text-muted-foreground leading-relaxed text-lg" data-testid="text-ceo-bio-1">
                رجل أعمال عماني طموح وصاحب رؤية استثنائية، أسس شركة النسيم العالمية في عام 
                <span className="text-primary font-bold"> 2022 </span>
                بهدف تقديم خدمات متميزة تلبي احتياجات رجال الأعمال وكبار الشخصيات في سلطنة عمان والشرق الأوسط.
              </p>

              <p className="text-muted-foreground leading-relaxed" data-testid="text-ceo-bio-2">
                بفضل خبرته الواسعة وشبكة علاقاته المتميزة، نجح في خدمة أكثر من 
                <span className="text-primary font-bold"> 250 عميلاً </span>
                من مختلف أنحاء الشرق الأوسط، مقدماً لهم حلولاً متكاملة في مجال تلخيص المعاملات الحكومية، 
                وتنسيق السفر، وحجوزات VIP، وخدمات العقارات.
              </p>

              <p className="text-muted-foreground leading-relaxed" data-testid="text-ceo-bio-3">
                يتميز بالتزامه الراسخ بأعلى معايير الجودة والاحترافية، وحرصه على بناء علاقات طويلة الأمد 
                مع العملاء قائمة على الثقة والمصداقية. تحت قيادته، أصبحت النسيم العالمية علامة فارقة 
                في عالم الخدمات المتكاملة.
              </p>

              {/* Achievement Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-6 border-t border-border">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="text-center p-3"
                    data-testid={`achievement-${achievement.id}`}
                  >
                    <achievement.icon className="w-6 h-6 text-primary mx-auto mb-2" aria-hidden="true" />
                    <p className="text-lg font-bold text-foreground" data-testid={`text-achievement-value-${achievement.id}`}>
                      {achievement.value}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-achievement-label-${achievement.id}`}>
                      {achievement.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
