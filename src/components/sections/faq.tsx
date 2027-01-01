import React, { useState } from 'react';
import { Card, CardContent } from '../ui/card';

interface FAQItem {
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    "question": "How does KN0X-FIT personalise a fitness plan?",
    "answer": "Your coach starts with your goals, training history and weekly schedule. For a workout plan, that includes the equipment you have and the days you can train. For a diet plan, it includes foods you like, your meal times and what you can cook."
  },
  {
    "question": "Do I need protein powder or supplements?",
    "answer": "No. Your plan can use food you already buy. For example, a meal with rice, dal and curd can provide both protein and carbohydrates. Your coach can suggest portions and other protein sources based on your goals and food preferences."
  },
  {
    "question": "How soon should I expect progress?",
    "answer": "Progress depends on your starting point, training, food and sleep. Start by tracking one thing you can repeat each week, such as the number of sessions you complete or the weight you can lift with good form. Look for a trend over several weeks."
  },
  {
    "question": "Do I need to be a beginner?",
    "answer": "No. If you already train, tell your coach about the exercises you do, the weights you use and where progress has slowed. If you are new to exercise, you can start with a short routine and learn a few movements at a time."
  },
  {
    "question": "What does ₹6,999 cover?",
    "answer": "One payment of ₹6,999 covers three months of either the Diet Plan or the Workout Plan. Each includes a trainer consultation and support for questions. If you want both food and training guidance, compare the General Fitness and Complete Transformation plans."
  },
  {
    "question": "Can I switch between home and gym workouts?",
    "answer": "Tell your trainer when and where you exercise. If you train in a gym during the week and at home on weekends, ask for alternatives that use your available equipment. A dumbbell row, for example, can replace a machine row in a home session."
  },
  {
    "question": "How do I qualify for an extra month of coaching?",
    "answer": "The extra month is part of the KN0X-ELITE programme for Complete Transformation clients. You need to follow the plan and send daily updates. Check the programme terms with your coach before enrolling so you know what to send and how missed updates affect eligibility."
  },
  {
    "question": "Which plans include daily check-ins?",
    "answer": "Complete Transformation includes daily follow-ups and a weekly review with your trainer. The Diet Plan, Workout Plan and General Fitness each include a consultation and support for questions. Choose based on how often you want to discuss your training and meals with a coach."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-16 sm:py-24" id="faq">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 id="frequently-asked-questions" className="text-3xl sm:text-4xl md:text-5xl font-bold text-knox-black mb-4 sm:mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Get answers to common questions about our fitness programs, pricing, and approach to sustainable health and wellness.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <Card key={index} className="overflow-hidden transition-all duration-200 hover:shadow-lg">
                <CardContent className="p-0">
                  <h3 id={"faq-question-" + index}>
                    <button type="button" onClick={() => toggleFAQ(index)} aria-expanded={openIndex === index}
                      aria-controls={"faq-answer-" + index}
                      className="flex items-center justify-between w-full text-left p-5 sm:p-6 font-semibold text-knox-black text-base sm:text-lg focus-visible:ring-2 focus-visible:ring-knox-red">
                      {faq.question}
                      <span className="ml-3 text-knox-red text-xl" aria-hidden="true">{openIndex === index ? "−" : "+"}</span>
                    </button>
                  </h3>
                  
                  <p id={"faq-answer-" + index} hidden={openIndex !== index} className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-600 leading-relaxed text-sm sm:text-base">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-knox-black text-white p-6 sm:p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 id="still-have-questions" className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Still Have Questions?</h3>
            <p className="text-gray-300 text-sm sm:text-base mb-5 sm:mb-6">
              Get personalized answers from our Expert Trainers. Contact us directly for specific questions about your fitness goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a 
                href="https://wa.me/919380422603?text=Hi%21%20I%20have%20questions%20about%20your%20fitness%20programs.%20Can%20you%20help%20me%20understand%20pricing%20and%20what%27s%20included%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-knox-red text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm sm:text-base"
              >
                WhatsApp Us
              </a>
              <a 
                href="/contact/"
                className="bg-transparent border-2 border-white text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-knox-black transition-colors text-sm sm:text-base"
              >
                Contact Form
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}