import { PlanPrice } from "../PlanPrice";
import { generalFitness } from "../../data/programs";
import { ProgramHero } from "../ProgramHero";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

function AnimatedHero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["sustainable", "balanced", "effective", "personalized", "natural"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <ProgramHero program="general" className="w-full">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex gap-6 py-12 lg:py-20 items-center justify-center flex-col">
          <div className="flex gap-4 flex-col">
            <h1 id="general-fitness-plan" className="text-5xl md:text-7xl max-w-4xl tracking-tighter text-center font-regular text-white">
              <span className="text-white">General Fitness Plan</span>
              </h1>
              <div aria-hidden="true" className="relative flex w-full justify-center overflow-hidden text-center text-4xl md:text-5xl min-h-[3.5rem]">
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold text-amber-200"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </div>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-gray-300 max-w-3xl text-center">
              Get a balanced meal plan, home or gym workouts and a consultation with a trainer. Together you’ll set a routine that works with your schedule and the equipment you have.
            </p>
          </div>
          <div className="text-center">
            <PlanPrice plan={generalFitness} />
            <Button size="lg" className="gap-4 bg-knox-red hover:bg-knox-darkred text-white" asChild>
              <a href="https://wa.me/919380422603?text=Hi%21%20I'm%20interested%20in%20the%20General%20Fitness%20Plan">
                Join General Fitness <Dumbbell className="w-4 h-4" />
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 mt-4 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-knox-red" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No Supplements Required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-knox-red" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Beginner-Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-knox-red" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Affordable Pricing</span>
            </div>
          </div>
        </div>
      </div>
    </ProgramHero>
  );
}

export { AnimatedHero };
