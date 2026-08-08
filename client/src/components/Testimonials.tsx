import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "أحمد المعمري",
    role: "رجل أعمال",
    content: "تعاملت مع شركة النسيم لإنجاز معاملات شركتي، وأبهرني مستوى الاحترافية والسرعة في التنفيذ. أنصح بهم بشدة.",
    rating: 5,
    initials: "أم",
    id: "testimonial-1",
  },
  {
    name: "فاطمة البلوشية",
    role: "مستثمرة عقارية",
    content: "ساعدوني في تلخيص معاملات عقارية معقدة بكل سهولة. فريق عمل محترف يفهم احتياجات العميل.",
    rating: 5,
    initials: "فب",
    id: "testimonial-2",
  },
  {
    name: "خالد الحارثي",
    role: "مدير تنفيذي",
    content: "خدمة VIP ممتازة لحجوزات السفر. كل شيء كان منظماً بشكل مثالي من الاستقبال حتى المغادرة.",
    rating: 5,
    initials: "خح",
    id: "testimonial-3",
  },
  {
    name: "سارة الرواحية",
    role: "صاحبة مشروع",
    content: "أفضل تجربة في إنجاز المعاملات الحكومية. وفروا علي الكثير من الوقت والجهد.",
    rating: 5,
    initials: "سر",
    id: "testimonial-4",
  },
  {
    name: "محمد السعيدي",
    role: "مستشار قانوني",
    content: "احترافية عالية في التعامل مع الأوراق الرسمية. فريق موثوق وسريع الاستجابة.",
    rating: 5,
    initials: "مس",
    id: "testimonial-5",
  },
  {
    name: "نورة الكندية",
    role: "سيدة أعمال",
    content: "خدمة راقية وتعامل محترم. أصبحوا الخيار الأول لي في كل معاملاتي التجارية.",
    rating: 5,
    initials: "نك",
    id: "testimonial-6",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24" aria-label="آراء العملاء">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-testimonials-badge">
            آراء العملاء
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-testimonials-heading">
            ماذا يقول عملاؤنا
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-testimonials-description">
            ثقة عملائنا هي أكبر دليل على جودة خدماتنا
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={itemVariants}>
              <Card 
                className="relative p-6 h-full bg-card/80 backdrop-blur-sm border-border/50 overflow-visible text-right"
                data-testid={`card-${testimonial.id}`}
              >
                {/* Quote Icon */}
                <div className="absolute -top-3 right-6" aria-hidden="true">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Quote className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4 pt-2 justify-end" role="img" aria-label={`تقييم ${testimonial.rating} من 5 نجوم`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground/90 leading-relaxed mb-6" data-testid={`text-${testimonial.id}-content`}>
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 flex-row-reverse">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-foreground text-sm" data-testid={`text-${testimonial.id}-name`}>
                      {testimonial.name}
                    </p>
                    <p className="text-muted-foreground text-xs" data-testid={`text-${testimonial.id}-role`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
