import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "كم يستغرق إنجاز المعاملة؟",
    answer: "يعتمد ذلك على نوع المعاملة وتعقيدها. المعاملات البسيطة تنجز خلال يوم إلى ثلاثة أيام، بينما المعاملات المعقدة قد تستغرق أسبوعاً أو أكثر. نحرص على إبقائك على اطلاع دائم بمراحل التنفيذ.",
    id: "faq-duration",
  },
  {
    question: "هل توجد خدمة مستعجلة؟",
    answer: "نعم، نوفر خدمة الإنجاز المستعجل للمعاملات العاجلة مع رسوم إضافية. تواصل معنا لمعرفة التفاصيل حسب نوع معاملتك.",
    id: "faq-urgent",
  },
  {
    question: "هل تقدمون خدمة VIP كاملة؟",
    answer: "بالتأكيد! نقدم خدمة VIP متكاملة تشمل: استقبال وتوديع المطار، حجوزات فندقية فاخرة، ترتيب المواعيد، تنسيق التنقلات، وإنجاز جميع المعاملات الرسمية.",
    id: "faq-vip",
  },
  {
    question: "هل يمكن متابعة العقارات من خارج عمان؟",
    answer: "نعم، نوفر خدمة متابعة العقارات للعملاء المقيمين خارج سلطنة عمان. نقوم بإنجاز جميع الإجراءات نيابة عنك مع تحديثات مستمرة عبر الواتساب أو الاتصال.",
    id: "faq-overseas",
  },
  {
    question: "كيف يتم الدفع والمتابعة؟",
    answer: "نقبل الدفع نقداً أو بالتحويل البنكي. يتم دفع جزء عند بدء العمل والباقي عند إتمام المعاملة. نوفر متابعة مستمرة عبر الواتساب مع تقارير دورية عن سير العمل.",
    id: "faq-payment",
  },
  {
    question: "ما هي المستندات المطلوبة عادة؟",
    answer: "تختلف المستندات حسب نوع المعاملة. بشكل عام نحتاج: الهوية الشخصية، جواز السفر، وأي مستندات متعلقة بالمعاملة المطلوبة. سنخبرك بالمستندات المحددة بعد معرفة تفاصيل طلبك.",
    id: "faq-documents",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/30" aria-label="الأسئلة الشائعة">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full" data-testid="text-faq-badge">
            الأسئلة الشائعة
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-faq-heading">
            لديك سؤال؟
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-faq-description">
            إليك إجابات الأسئلة الأكثر شيوعاً
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-card border border-border/50 rounded-2xl px-6 overflow-hidden"
                data-testid={`accordion-${faq.id}`}
              >
                <AccordionTrigger 
                  className="text-right text-base font-medium hover:no-underline py-5"
                  data-testid={`button-${faq.id}`}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent 
                  className="text-muted-foreground leading-relaxed pb-5 text-right"
                  data-testid={`text-${faq.id}-answer`}
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
