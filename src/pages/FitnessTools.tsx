import { useState, useRef, useEffect, type ReactNode, type FormEvent } from 'react';
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  LockKeyhole,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { CoachPrompt } from '../components/CoachContact';
import { SEOHead } from '../components/SEOHead';
import {
  activities,
  bodyStats,
  energy,
  inchToCm,
  lbToKg,
  protein,
  proteinRanges,
  recomposition,
  type Body,
} from '../lib/fitness';
import { trackLeadEvent } from '../lib/leadEvents';
import './FitnessTools.css';

const tools = [
  {
    slug: 'calorie-calculator',
    inputs: "Calorie inputs",
    question: "What does maintenance mean?",
    example: "Maintenance calories are the energy you need to keep your weight roughly steady. A calculator can only estimate that number. If your daily target is 2,200 kcal, for example, an average of 2,200 across a week matters more than hitting that figure exactly every day.",
    tip: "Check the activity level you chose. A desk job with two gym sessions a week looks different from a job spent walking all day. Compare your estimate with your usual intake and your weight trend over several weeks before adjusting it.",
    category: 'Nutrition',
    art: '0% 0%',
    action: 'Calculate calories',
    prompt: 'See your estimated resting burn, maintenance and daily goal.',
    title: 'Daily calories',
    name: 'Daily Calorie Calculator',
    short: 'Find your daily target for losing, gaining or maintaining weight.',
    description:
      'Estimate maintenance calories and a daily target using your age, height, weight and activity level.',
  },
  {
    slug: 'protein-calculator',
    inputs: "Protein inputs",
    question: "How do I split protein across meals?",
    example: "A daily protein target is a range based on your weight and activity. For example, a 70 kg adult who strength trains gets a range of 112 to 140 grams here. Across four meals, that works out to about 28 to 35 grams per meal.",
    tip: "If breakfast is usually light, try adding curd, eggs or tofu. You can make up the rest at lunch and dinner. Count protein in the portion you eat, using the same cooked or raw weight listed on the label.",
    category: 'Nutrition',
    art: '50% 0%',
    action: 'Calculate protein',
    prompt: 'Get a daily range and a simple target per meal.',
    title: 'Protein intake',
    name: 'Protein Intake Calculator',
    short: 'See how much protein to aim for at each meal.',
    description: 'Find a daily protein range for your activity level and split it across the meals you eat.',
  },
  {
    slug: 'body-recomposition',
    inputs: "Training week",
    question: "What is body recomposition?",
    example: "Body recomposition means gaining muscle while losing body fat. Your weight may stay fairly steady even when your strength and waist measurement change. This tool divides estimated weekly calories between lifting days and rest days and gives you a protein range.",
    tip: "For a three-day routine, use the training target on your three lifting days and the rest target on the other four. If you move a session, move its target too. Use your training log and recovery to judge how the week went.",
    category: 'Body metrics',
    art: '0% 100%',
    action: 'Build my week',
    prompt: 'See how to spread energy across your training week.',
    title: 'Body recomposition',
    name: 'Body Recomposition Calculator',
    short: 'Balance training days and rest days across your week.',
    description:
      'Plan calories for lifting and rest days around estimated maintenance, with a daily protein range.',
  },
  {
    slug: 'bmi-ffmi-calculator',
    inputs: "Measurements",
    question: "How are BMI and FFMI different?",
    example: "BMI compares total body weight with height. FFMI compares fat-free mass with height, so it needs an estimate of body fat. Two people who are 170 cm tall and weigh 70 kg have the same BMI. Their FFMI can differ if their body composition differs.",
    tip: "Leave the body fat field blank if you do not have a measurement. Entering a guess can make the result misleading. For comparisons over time, use the same measurement method under similar conditions. Neither number on its own tells you how healthy you are.",
    category: 'Body metrics',
    art: '50% 100%',
    action: 'Calculate indices',
    prompt: 'Body fat is optional. Leave it blank for BMI alone.',
    title: 'BMI & FFMI',
    name: 'BMI & FFMI Calculator',
    short: 'Compare body mass and fat-free mass for your height.',
    description:
      'Calculate adult BMI from height and weight. Add a body fat estimate for lean mass and fat-free mass index.',
  },
] as const;
const route = (i: number) => (i < 0 ? '/tools/' : '/tools/' + tools[i].slug + '/');
const base = 'https://kn0x.fit';
const link = (i: number) => base + route(i);
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const dec = (n: number) => Number(n.toFixed(1));
function Art({ i }: { i: number }) {
  return <span aria-hidden="true" className="ft-art" style={{ backgroundPosition: tools[i].art }} />;
}
function Grid() {
  const [category, setCategory] = useState('All tools');
  return (
    <>
      <div className="ft-intro">
        <div>
          <p className="ft-label">
            <i />
            KN0X-FIT / Free calculators
          </p>
          <h1 id="fitness-tools">
            Fitness tools<span>.</span>
          </h1>
          <p>Find your calorie and protein targets and check your body metrics.</p>
        </div>
        <div className="ft-pills" role="group" aria-label="Filter tools">
          {['All tools', 'Nutrition', 'Body metrics'].map((name) => (
            <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="ft-grid">
        {tools.map(
          (t, i) =>
            (category === 'All tools' || category === t.category) && (
              <Link key={t.slug} className={'ft-tile ft-tone-' + i} to={route(i)}>
                <Art i={i} />
                <div className="ft-copy">
                  <span className="ft-no">
                    0{i + 1}
                    <i />
                  </span>
                  <h2 id={t.slug}>{t.title}</h2>
                  <p>{t.short}</p>
                  <span className="ft-open">
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ),
        )}
      </div>
    </>
  );
}
function Switcher({ i }: { i: number }) {
  const go = useNavigate();
  return (
    <div className="ft-bar">
      <Link to="/tools/">
        <ArrowLeft size={17} />
        All tools
      </Link>
      <label>
        Switch tool <ChevronDown size={16} />
        <select aria-label="Switch tool" value={i} onChange={(e) => go(route(+e.target.value))}>
          {tools.map((t, j) => (
            <option key={t.slug} value={j}>
              {t.title}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
type InputProps = {
  label: string;
  unit: string;
  value: string;
  set: (s: string) => void;
  min: number;
  max: number;
  optional?: boolean;
  integer?: boolean;
};
function NumberInput({ label, unit, value, set, min, max, optional, integer }: InputProps) {
  return (
    <label className="ft-field">
      {label}
      <span className="ft-number">
        <input
          type="number"
          step={integer ? 1 : 'any'}
          inputMode={integer ? 'numeric' : 'decimal'}
          min={min}
          max={max}
          required={!optional}
          value={value}
          placeholder={optional ? 'For FFMI' : undefined}
          onChange={(e) => set(e.target.value)}
        />
        <span>{unit}</span>
      </span>
    </label>
  );
}
function Select({
  label,
  rows,
  value,
  set,
}: {
  label: string;
  rows: readonly string[];
  value: number;
  set: (i: number) => void;
}) {
  return (
    <label className="ft-field">
      {label}
      <select value={value} onChange={(e) => set(+e.target.value)}>
        {rows.map((s, i) => (
          <option key={s} value={i}>
            {s}
          </option>
        ))}
      </select>
    </label>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="ft-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
function Big({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="ft-output">
      <span>{label}</span>
      <p>
        {value} <small>{unit}</small>
      </p>
    </div>
  );
}
function Result({ children, i, showPrompt }: { children: ReactNode; i: number; showPrompt: boolean }) {
  const box = useRef<HTMLDivElement>(null),
    content = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('Copy result');
  useEffect(() => {
    trackLeadEvent('fitness_tool_result', 'fitness_tool', tools[i].slug);
    if (box.current) {
      box.current.focus({ preventScroll: true });
      const top = box.current.getBoundingClientRect().top;
      if (top < 74 || top > window.innerHeight * 0.55) box.current.scrollIntoView({ block: 'start' });
    }
  }, [i]);
  async function copy() {
    try {
      const summary = content.current?.innerText
        .split(/Check my protein|See sample workouts/)[0]
        .trim();
      await navigator.clipboard.writeText(tools[i].name + '\n' + summary + '\n' + link(i));
      setMessage('Copied');
    } catch {
      setMessage('Select the result to copy it');
    }
    window.setTimeout(() => setMessage('Copy result'), 2300);
  }
  return (
    <div
      className="ft-result"
      tabIndex={-1}
      ref={box}
      role="region"
      aria-label="Your result"
    >
      <p className="ft-label">
        <i /> Your estimate
      </p>
      <div ref={content} aria-live="polite" aria-atomic="true">
        {children}
      </div>
      <button className="ft-copy-btn" onClick={copy} type="button">
        {message === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
        {message}
      </button>
      {showPrompt && <CoachPrompt topic={tools[i].slug} />}
    </div>
  );
}
function Empty({ i }: { i: number }) {
  return (
    <div className={'ft-empty ft-tone-' + i}>
      <Art i={i} />
      <p>{tools[i].prompt}</p>
    </div>
  );
}
function Submit({ text, reset }: { text: string; reset: () => void }) {
  return (
    <div className="ft-actions">
      <button type="submit" className="ft-primary">
        {text}
        <ArrowRight size={18} />
      </button>
      <button type="button" className="ft-clear" onClick={reset}>
        <RotateCcw size={15} /> Reset
      </button>
    </div>
  );
}
const initial = { mass: '', height: '', age: '', sex: 0, activity: 1, metric: true };
type Measures = typeof initial;
const goals = ['Maintain weight', 'Lose fat gradually', 'Gain weight gradually'];
function Calculator({ i, values, update }: { i: number; values: Measures; update: (x: Measures) => void }) {
  const [goal, setGoal] = useState(0),
    [level, setLevel] = useState(2),
    [meals, setMeals] = useState(4),
    [days, setDays] = useState(3),
    [fat, setFat] = useState('');
  const [result, setResult] = useState<ReactNode>(null);
  const [showPrompt, setShowPrompt] = useState(true);
  const { mass, height, age, sex, activity, metric } = values;
  const { slug } = tools[i];
  const needsEnergy = slug === 'calorie-calculator' || slug === 'body-recomposition';
  function modify(next: Partial<Measures>) {
    update({ ...values, ...next });
    setResult(null);
  }
  function units() {
    const convert = (s: string, ratio: number) =>
      s ? String(Number((+s * (metric ? 1 / ratio : ratio)).toFixed(3))) : '';
    modify({ metric: !metric, mass: convert(mass, lbToKg), height: convert(height, inchToCm) });
  }
  function reset() {
    update(initial);
    setGoal(0);
    setLevel(2);
    setMeals(4);
    setDays(3);
    setFat('');
    setResult(null);
  }
  function calculate(e: FormEvent) {
    e.preventDefault();
    const kg = +mass * (metric ? 1 : lbToKg),
      cm = +height * (metric ? 1 : inchToCm);
    const body: Body = { kg, cm, age: +age, sex: sex === 0 ? 'male' : 'female', activity };
    const stats = bodyStats(kg, cm, fat ? +fat : undefined);
    if (slug === 'protein-calculator') {
      const p = protein(kg, level, meals);
      setResult(
        <>
          <Big label="Daily protein" value={p.low + '–' + p.high} unit="g" />
          <Stat label={'Across ' + meals + ' meals'} value={'≈ ' + p.perMeal + ' g each'} />
          <p>Use the middle of the range as a starting point. Meals can vary across the day.</p>
        </>,
      );
    } else if (slug === 'bmi-ffmi-calculator') {
      setResult(
        <>
          <Big label="Body mass index" value={stats.index.toFixed(1)} unit="kg/m²" />
          {stats.lean != null && stats.ffmi != null ? (
            <>
              <Stat label="Fat-free mass index" value={stats.ffmi.toFixed(1) + ' kg/m²'} />
              <Stat
                label="Fat-free mass"
                value={dec(stats.lean / (metric ? 1 : lbToKg)) + (metric ? ' kg' : ' lb')}
              />
              <p>
                Fat-free mass includes water, bone, organs and muscle. Accuracy depends on your body fat
                estimate.
              </p>
            </>
          ) : (
            <p>Add a measured body fat percentage to see your FFMI. BMI alone cannot tell muscle from fat.</p>
          )}
        </>,
      );
    } else {
      const c = energy(body, (['maintain', 'lose', 'gain'] as const)[goal]);
      const seekGuidance = c.rest < 900 || stats.index < 18.5 || stats.index >= 40;
      setShowPrompt(!seekGuidance && !c.limited);
      if (seekGuidance) {
        setResult(
          <>
            <h2 id="get-a-personal-estimate">Get a personal estimate</h2>
            <p>
              Check your height, weight and units. At these measurements a general calorie formula can be
              misleading. A registered dietitian can help set an appropriate target.
            </p>
          </>,
        );
      } else if (slug === 'calorie-calculator') {
        setResult(
          <>
            <Big
              label={c.limited ? 'Estimated maintenance' : goals[goal]}
              value={fmt(c.target)}
              unit="kcal/day"
            />
            <Stat label="Resting energy" value={fmt(c.rest) + ' kcal'} />
            <Stat label="Maintenance" value={fmt(c.maintenance) + ' kcal'} />
            <p>
              {c.limited
                ? 'A lower target may be inappropriate at this weight or energy level. Check with a dietitian before reducing intake.'
                : 'Use this as a starting estimate. Review your energy and weight trend after two to four weeks.'}
            </p>
            <Link to={route(1)}>
              Check my protein <ArrowRight size={16} />
            </Link>
          </>,
        );
      } else {
        const r = recomposition(body, days);
        setResult(
          <>
            <Big label="Weekly average per day" value={fmt(r.maintenance)} unit="kcal" />
            <div className="ft-days" aria-hidden="true">
              {Array.from({ length: 7 }, (_, j) => (
                <i key={j} className={j < days ? 'lift' : ''} />
              ))}
            </div>
            <Stat label={days + ' lifting days'} value={fmt(r.training) + ' kcal/day'} />
            <Stat label={7 - days + ' rest days'} value={fmt(r.rest) + ' kcal/day'} />
            <Stat label="Protein every day" value={r.protein.low + '–' + r.protein.high + ' g'} />
            <p>
              Train progressively and track strength and waist changes every few weeks. Eating the same
              maintenance calories daily is also an option.
            </p>
            <a href="/blog/2-3-4-day-workout-split/">
              See sample workouts <ArrowRight size={16} />
            </a>
          </>,
        );
      }
    }
  }
  return (
    <div className="ft-layout">
      <form className="ft-form" onSubmit={calculate} onChange={() => setResult(null)}>
        <div className="ft-row">
          <h2 id="calculator-inputs">{tools[i].inputs}</h2>
          <div className="ft-pills" role="group" aria-label="Units">
            {['Metric', 'US'].map((name, j) => (
              <button
                key={name}
                type="button"
                aria-pressed={metric === !j}
                onClick={() => metric !== !j && units()}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="ft-fields">
          <NumberInput
            label="Weight"
            value={mass}
            unit={metric ? 'kg' : 'lb'}
            min={metric ? 30 : 66}
            max={metric ? 300 : 662}
            set={(mass) => modify({ mass })}
          />
          {slug !== 'protein-calculator' && (
            <NumberInput
              label="Height"
              value={height}
              unit={metric ? 'cm' : 'in'}
              min={metric ? 120 : 47}
              max={metric ? 230 : 91}
              set={(height) => modify({ height })}
            />
          )}
          {needsEnergy && (
            <>
              <NumberInput
                label="Age"
                unit="years"
                min={18}
                max={90}
                integer
                value={age}
                set={(age) => modify({ age })}
              />
              <Select
                label="Sex for equation"
                rows={['Male', 'Female']}
                value={sex}
                set={(sex) => modify({ sex })}
              />
            </>
          )}
          {slug === 'protein-calculator' && (
            <Select
              label="Meals per day"
              rows={['2', '3', '4', '5', '6']}
              value={meals - 2}
              set={(v) => setMeals(v + 2)}
            />
          )}
        </div>
        {needsEnergy && (
          <Select
            label="Weekly activity"
            rows={activities.map((a) => a[0])}
            value={activity}
            set={(activity) => modify({ activity })}
          />
        )}
        {slug === 'calorie-calculator' && <Select label="Goal" value={goal} set={setGoal} rows={goals} />}
        {slug === 'protein-calculator' && (
          <Select label="Training focus" value={level} set={setLevel} rows={proteinRanges.map((r) => r[0])} />
        )}
        {slug === 'body-recomposition' && (
          <Select
            label="Strength training days per week"
            rows={['2', '3', '4', '5']}
            value={days - 2}
            set={(v) => setDays(v + 2)}
          />
        )}
        {slug === 'bmi-ffmi-calculator' && (
          <NumberInput
            label="Body fat (optional)"
            unit="%"
            min={3}
            max={70}
            value={fat}
            set={setFat}
            optional
          />
        )}
        <Submit text={tools[i].action} reset={reset} />
      </form>
      {result ? <Result i={i} showPrompt={showPrompt}>{result}</Result> : <Empty i={i} />}
    </div>
  );
}

function Method({ i }: { i: number }) {
  const { slug } = tools[i];
  return (
    <details className="ft-method">
      <summary>
        How we calculate this <Plus size={17} />
      </summary>
      {(slug === 'calorie-calculator' || slug === 'body-recomposition') && (
        <p>
          We use the <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/">Mifflin–St Jeor equation</a> for
          resting energy, then multiply by a rough activity factor of 1.2 to 1.9. Individual energy needs
          vary.
        </p>
      )}
      {slug === 'calorie-calculator' && (
        <p>We use a 10% reduction for gradual loss and a 5% increase for gradual gain, where appropriate.</p>
      )}
      {slug === 'body-recomposition' && (
        <p>
          We move up to 4% extra to each lifting day and spread the difference over rest days. This is an
          optional schedule. It cannot predict how much muscle you will gain or fat you will lose.
        </p>
      )}
      {(slug === 'protein-calculator' || slug === 'body-recomposition') && (
        <p>
          We use 0.8–1 g/kg for general health, 1.2–1.6 for active adults and 1.6–2 for strength training. See{' '}
          <a href="https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/">
            NIH guidance on sports nutrition
          </a>
          . Actual needs vary with body composition and training.
        </p>
      )}
      {slug === 'bmi-ffmi-calculator' && (
        <p>
          <a href="https://www.cdc.gov/bmi/about/index.html">BMI</a> is weight in kg divided by height in
          metres squared. FFMI uses fat-free mass instead, calculated as weight × (1 − body fat % ÷ 100). Both
          are unadjusted estimates and cannot diagnose health conditions.
        </p>
      )}
    </details>
  );
}
export function FitnessTools() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const i = tools.findIndex((t) => t.slug === slug),
    current = tools[i];
  const [values, update] = useState<Measures>(initial);
  const page = useRef<HTMLElement>(null),
    previous = useRef(pathname);
  useEffect(() => {
    if (previous.current !== pathname) {
      window.scrollTo(0, 0);
      page.current?.focus({ preventScroll: true });
    }
    previous.current = pathname;
    if (current) trackLeadEvent('fitness_tool_open', 'fitness_tool', current.slug);
  }, [pathname, current]);
  return (
    <>
      <SEOHead
        title={(current?.name ?? 'Free Fitness Tools & Nutrition Calculators') + ' | KN0X-FIT'}
        description={
          current?.description ??
          'Estimate daily calories and protein, plan body recomposition and calculate BMI and FFMI with four free fitness tools. No sign-up needed.'
        }
        canonical={link(i)}
        ogImage={base + '/fitness-tools.webp'}
        breadcrumb={[
          { name: 'Home', url: base + '/' },
          { name: 'Fitness tools', url: link(-1) },
          ...(current ? [{ name: current.name, url: link(i) }] : []),
        ]}
        structuredData={
          current
            ? {
                '@context': 'https://schema.org',
                '@type': 'WebApplication',
                name: current.name,
                url: link(i),
                description: current.description,
                applicationCategory: 'HealthApplication',
                operatingSystem: 'Any',
                offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
              }
            : {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                itemListElement: tools.map((t, j) => ({
                  '@type': 'ListItem',
                  name: t.name,
                  position: j + 1,
                  url: link(j),
                })),
              }
        }
      />
      <main id="main-content" className="ft" tabIndex={-1} ref={page}>
        <div className="ft-shell">
          {!current ? (
            <>
              <Grid />
              <CoachPrompt topic="tools" />
              <section className="ft-explainer" aria-labelledby="which-calculator">
                <h2 id="which-calculator">Which calculator should I use first?</h2>
                <p>For meal planning, start with daily calories and then use the protein calculator to split a target across meals. If you lift weights and want to plan food around training days, try body recomposition. For a quick height and weight check, use BMI.</p>
                <p>Each calculator explains its method below the result. Choose metric or US units and check how you entered your height and weight. Treat each estimate as a starting point. You can return and change your inputs as your schedule changes.</p>
                <p><a className="font-semibold underline" href="/blog/when-to-increase-weights/#workout-log">Get a free four-session workout log</a> to track your lifts alongside your nutrition.</p>
              </section>
            </>
          ) : (
            <>
              <Switcher i={i} />
              <div className={'ft-guide ft-tone-' + i}>
                <Art i={i} />
                <div>
                  <h1 id={current.slug}>{current.name}</h1>
                  <p>{current.description}</p>
                </div>
              </div>
              <Calculator key={'calculator-' + i} i={i} values={values} update={update} />
              <section className="ft-explainer" aria-labelledby="tool-example">
                <h2 id="tool-example">{current.question}</h2>
                <p>{current.example}</p>
                <p>{current.tip}</p>
                <p className="font-semibold underline">
                  {current.slug === 'protein-calculator' || current.slug === 'calorie-calculator'
                    ? <a href="/blog/100g-protein-without-powder/">See how 100 g of protein fits into four meals</a>
                    : <a href="/blog/how-to-track-body-recomposition/">See a four-week example of tracking body recomposition</a>}
                </p>
              </section>
              <Method key={'method-' + i} i={i} />
              <p className="ft-safety">
                For general information for adults. If you’re pregnant, breastfeeding, managing a medical
                condition or recovering from disordered eating, ask a clinician for individual guidance.
              </p>
            </>
          )}
          <div className="ft-foot">
            <p>
              <LockKeyhole size={17} />
              Free to use. No sign-up. Calculator entries stay on this page.
            </p>
            <a
              href="/plan-finder/"
              onClick={() =>
                trackLeadEvent('fitness_tool_plan_click', 'fitness_tool', current?.slug ?? 'directory')
              }
            >
              Find my coaching plan <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
