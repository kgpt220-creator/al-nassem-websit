import { motion } from "framer-motion";
import { Target, Eye, Award } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30" aria-label="عن الشركة">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-about-badge">
            عن الشركة
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-about-heading">
            شركة النسيم العالمية
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-description">
            شركة عمانية رائدة في مجال تلخيص وإنجاز المعاملات، نسعى لتقديم أعلى
            مستويات الخدمة والاحترافية لعملائنا الكرام
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center p-8 rounded-3xl bg-card border border-border/50"
            data-testid="card-mission"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
              <Target className="w-8 h-8 text-primary" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4" data-testid="text-mission-title">رسالتنا</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-mission-content">
              تقديم خدمات احترافية متكاملة تلبي احتياجات عملائنا بأعلى معايير
              الجودة والسرعة والخصوصية، مما يوفر عليهم الوقت والجهد.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center p-8 rounded-3xl bg-card border border-border/50"
            data-testid="card-vision"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary/20 mb-6">
              <Eye className="w-8 h-8 text-secondary" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4" data-testid="text-vision-title">رؤيتنا</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-vision-content">
              أن نكون الخيار الأول والأكثر موثوقية في سلطنة عمان لإنجاز المعاملات
              وخدمات رجال الأعمال بكفاءة واحترافية عالية.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center p-8 rounded-3xl bg-card border border-border/50"
            data-testid="card-values"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/20 mb-6">
              <Award className="w-8 h-8 text-accent" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4" data-testid="text-values-title">قيمنا</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-values-content">
              نلتزم بالنزاهة والشفافية في جميع تعاملاتنا، مع الحفاظ على السرية
              التامة والاحترافية العالية في خدمة عملائنا.
            </p>
          </motion.div>
        </div>

        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border/50" data-testid="card-company-info">
            <p className="text-lg font-bold text-foreground mb-2" data-testid="text-company-full-name-ar">
              شركة النسيم العالمية للأعمال المتكاملة ش.ش.و
            </p>
            <p className="text-muted-foreground" dir="ltr" data-testid="text-company-full-name-en">
              AL NASSEM INTERNATIONAL INTEGRATED BUSINESS Co.S.P.C
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
