import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Faq() {
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question: "Are my personal details kept confidential?",
      answer:
        "Yes. All personal details are handled securely and never shared without consent.",
    },
    {
      question: "What types of scams do you cover?",
      answer:
        "We cover investment scams, crypto frauds, job scams, phishing, and online payment fraud.",
    },
    {
      question: "What happens after I report a scam?",
      answer:
        "Our team reviews your case and guides you on recovery steps and legal options.",
    },
    {
      question: "How do I report a scam?",
      answer:
        "You can report through our contact form or email with all available proof.",
    },
    {
      question: "What is our purpose?",
      answer:
        "Our goal is to help victims recover funds and stay protected from future scams.",
    },
  ];

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="w-full px-4 mt-24 flex justify-center">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl font-bold text-red-500">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-300 mt-6 leading-relaxed">
            Have questions about scams or how we can help? Our FAQs explain how
            to report fraud, recover funds, and stay safe from future scams.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-2xl px-6 py-5 cursor-pointer"
            >
              <div
                onClick={() => toggle(index)}
                className="flex justify-between items-center"
              >
                <h3 className="text-white font-semibold">
                  {item.question}
                </h3>

                {active === index ? (
                  <Minus className="text-red-500" />
                ) : (
                  <Plus className="text-red-500" />
                )}
              </div>
              {active === index && (
                <p className="text-gray-300 mt-4 text-sm leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
