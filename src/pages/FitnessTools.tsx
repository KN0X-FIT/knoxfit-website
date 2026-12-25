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
  Search,
  Trash2,
} from 'lucide-react';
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
import {
  dosaPlate,
  foodIds,
  foods,
  preferences,
  staples,
  suggestions,
  totals,
  type Food,
  type Plate,
} from '../lib/food';
import { trackLeadEvent } from '../lib/leadEvents';
import './FitnessTools.css';

const tools = [
  {
    slug: 'calorie-calculator',
    title: 'Daily calories',
    name: 'Daily Calorie Calculator',
    short: 'Find your daily target for losing, gaining or maintaining weight.',
    description:
      'Estimate maintenance calories and a daily target using your age, height, weight and activity level.',
  },
  {
    slug: 'protein-calculator',
    title: 'Protein intake',
    name: 'Protein Intake Calculator',
    short: 'See how much protein to aim for at each meal.',
    description: 'Find a daily protein range for your activity level and split it across the meals you eat.',
  },
  {
    slug: 'indian-food-calculator',
    title: 'Indian food',
    name: 'Indian Food Calorie Calculator',
    short: 'Count calories and macros in your favourite dishes.',
    description:
      'Add dosa, chapati, dal and more by serving or weight. See calories, protein, carbs and fat for your whole plate.',
  },
  {
    slug: 'body-recomposition',
    title: 'Body recomposition',
    name: 'Body Recomposition Calculator',
    short: 'Balance training days and rest days across your week.',
    description:
      'Plan calories for lifting and rest days around estimated maintenance, with a daily protein range.',
  },
  {
    slug: 'bmi-ffmi-calculator',
    title: 'BMI & FFMI',
    name: 'BMI & FFMI Calculator',
    short: 'Compare body mass and fat-free mass for your height.',
    description:
      'Calculate adult BMI from height and weight. Add a body fat estimate for lean mass and fat-free mass index.',
  },
  {
    slug: 'meal-builder',
    title: 'Meal builder',
    name: 'Personalised Meal Builder',
    short: 'Build a plate around your food preferences and goals.',
    description:
      'Choose a staple and dietary preference. Get portion ideas close to your calorie and protein goals, then adjust each ingredient.',
  },
];
const route = (i: number) => (i < 0 ? '/tools/' : '/tools/' + tools[i].slug + '/');
const base = 'https://kn0x.fit';
const link = (i: number) => base + route(i);
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const dec = (n: number) => Number(n.toFixed(1));
function Art({ i }: { i: number }) {
  return (
    <span
      aria-hidden="true"
      className="ft-art"
      style={{ backgroundPosition: (i % 3) * 50 + '% ' + Math.floor(i / 3) * 100 + '%' }}
    />
  );
}
function Grid() {
  const [category, setCategory] = useState(0);
  return (
    <>
      <div className="ft-intro">
        <div>
          <p className="ft-label">
            <i />
            KN0X-FIT / Free calculators
          </p>
          <h1>
            Fitness tools<span>.</span>
          </h1>
          <p>Plan your meals, fuel your training and understand your numbers.</p>
        </div>
        <div className="ft-pills" role="group" aria-label="Filter tools">
          {['All tools', 'Nutrition', 'Body metrics'].map((name, i) => (
            <button key={i} aria-pressed={i === category} onClick={() => setCategory(i)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="ft-grid">
        {tools.map(
          (t, i) =>
            (category === 0 || category === (i === 3 || i === 4 ? 2 : 1)) && (
              <Link key={t.slug} className={'ft-tile ft-tone-' + i} to={route(i)}>
                <Art i={i} />
                <div className="ft-copy">
                  <span className="ft-no">
                    0{i + 1}
                    <i />
                  </span>
                  <h2>{t.title}</h2>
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
function Result({ children, i }: { children: ReactNode; i: number }) {
  const box = useRef<HTMLDivElement>(null),
    content = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('Copy result');
  useEffect(() => {
    trackLeadEvent('fitness_tool_result', 'fitness_tool', tools[i].slug);
    if (i !== 2 && box.current) {
      box.current.focus({ preventScroll: true });
      const top = box.current.getBoundingClientRect().top;
      if (top < 74 || top > window.innerHeight * 0.55) box.current.scrollIntoView({ block: 'start' });
    }
  }, [i]);
  async function copy() {
    try {
      const summary = content.current?.innerText
        .split(/Check my protein|Build a meal|See sample workouts|Build another meal|Swap protein/)[0]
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
      id="plate-result"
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
    </div>
  );
}
const prompts = [
  'See your estimated resting burn, maintenance and daily goal.',
  'Get a daily range and a simple target per meal.',
  'Add a food to see the totals for your plate.',
  'See how to spread energy across your training week.',
  'Body fat is optional. Leave it blank for BMI alone.',
  'Get the closest match from our foods, then swap the protein or fine-tune your portions.',
];
function Empty({ i }: { i: number }) {
  return (
    <div className={'ft-empty ft-tone-' + i}>
      <Art i={i} />
      <p>{prompts[i]}</p>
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
const labels = ['Calculate calories', 'Calculate protein', '', 'Build my week', 'Calculate indices'];
function Calculator({ i, values, update }: { i: number; values: Measures; update: (x: Measures) => void }) {
  const [goal, setGoal] = useState(0),
    [level, setLevel] = useState(2),
    [meals, setMeals] = useState(4),
    [days, setDays] = useState(3),
    [fat, setFat] = useState('');
  const [result, setResult] = useState<ReactNode>(null);
  const { mass, height, age, sex, activity, metric } = values;
  const needsEnergy = i === 0 || i === 3;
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
    if (i === 1) {
      const p = protein(kg, level, meals);
      setResult(
        <>
          <Big label="Daily protein" value={p.low + '–' + p.high} unit="g" />
          <Stat label={'Across ' + meals + ' meals'} value={'≈ ' + p.perMeal + ' g each'} />
          <p>Use the middle of the range as a starting point. Meals can vary across the day.</p>
          <Link to={route(5)}>
            Build a meal <ArrowRight size={16} />
          </Link>
        </>,
      );
    } else if (i === 4) {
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
      if (c.rest < 900 || stats.index < 18.5 || stats.index >= 40) {
        setResult(
          <>
            <h2>Get a personal estimate</h2>
            <p>
              Check your height, weight and units. At these measurements a general calorie formula can be
              misleading. A registered dietitian can help set an appropriate target.
            </p>
          </>,
        );
      } else if (i === 0) {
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
          <h2>Your details</h2>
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
          {i !== 1 && (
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
          {i === 1 && (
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
        {i === 0 && <Select label="Goal" value={goal} set={setGoal} rows={goals} />}
        {i === 1 && (
          <Select label="Training focus" value={level} set={setLevel} rows={proteinRanges.map((r) => r[0])} />
        )}
        {i === 3 && (
          <Select
            label="Strength training days per week"
            rows={['2', '3', '4', '5']}
            value={days - 2}
            set={(v) => setDays(v + 2)}
          />
        )}
        {i === 4 && (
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
        <Submit text={labels[i]} reset={reset} />
      </form>
      {result ? <Result i={i}>{result}</Result> : <Empty i={i} />}
    </div>
  );
}

function PlateTotals({ plate }: { plate: Plate }) {
  const values = totals(plate);
  const macros = [values.protein * 4, values.carbs * 4, values.fat * 9];
  return (
    <>
      <Big label="Total for this meal" value={fmt(values.kcal)} unit="kcal" />
      <div className="ft-macros" aria-hidden="true">
        {macros.map((m, i) => (
          <i key={i} style={{ flex: m }} />
        ))}
      </div>
      {['Protein', 'Carbs', 'Fat'].map((name, i) => (
        <Stat key={name} label={name} value={dec([values.protein, values.carbs, values.fat][i]) + ' g'} />
      ))}
      <p>
        {foodIds
          .filter((id) => plate[id])
          .map((id) => foods[id].name + ' (' + dec(plate[id]!) + ' g)')
          .join(' · ')}
      </p>
    </>
  );
}
function Ingredient({
  id,
  amount,
  setAmount,
  remove,
}: {
  id: Food;
  amount: number;
  setAmount: (n: number) => void;
  remove: () => void;
}) {
  const f = foods[id];
  const [basis, setBasis] = useState(amount % f.grams === 0 ? 'servings' : 'grams');
  const factor = basis === 'servings' ? f.grams : 1;
  const [draft, setDraft] = useState<string | null>(null);
  function edit(value: string) {
    setDraft(value);
    const grams = +value * factor;
    setAmount(grams >= 0.1 && grams <= 5000 ? grams : 0);
  }
  return (
    <div className="ft-ingredient">
      <div className="ft-row">
        <b>{f.name}</b>
        <button className="ft-icon" type="button" aria-label={'Remove ' + f.name} onClick={remove}>
          <Trash2 size={17} />
        </button>
      </div>
      <p>
        {f.serving} · {f.grams} g · {f.kcal} kcal
      </p>
      <div className="ft-amount">
        <input
          type="number"
          step="any"
          min={0.1 / factor}
          max={5000 / factor}
          required
          inputMode="decimal"
          aria-label={f.name + ' amount'}
          value={draft ?? String(Number((amount / factor).toFixed(4)))}
          onChange={(event) => edit(event.target.value)}
          onBlur={() => {
            if (amount) setDraft(null);
          }}
        />
        <select
          aria-label={f.name + ' unit'}
          value={basis}
          onChange={(e) => {
            setBasis(e.target.value);
            setDraft(null);
          }}
        >
          <option value="servings">Servings</option>
          <option value="grams">Grams</option>
        </select>
        <strong>{amount ? fmt((amount * f.kcal) / f.grams) + ' kcal' : '—'}</strong>
      </div>
      {!amount && <small role="alert">Enter a portion between 0.1 g and 5,000 g.</small>}
    </div>
  );
}
function Counter({ plate, change }: { plate: Plate; change: (p: Plate) => void }) {
  const [term, setTerm] = useState(''),
    [open, setOpen] = useState(false),
    [version, setVersion] = useState(0);
  const ids = Object.keys(plate) as Food[];
  const valid = ids.length > 0 && ids.every((id) => plate[id]! > 0);
  const matches = foodIds.filter((id) =>
    (foods[id].name + ' ' + foods[id].aliases).toLowerCase().includes(term.trim().toLowerCase()),
  );
  function load(p: Plate) {
    setVersion((v) => v + 1);
    setTerm('');
    setOpen(false);
    change(p);
  }
  function jump() {
    const result = document.getElementById('plate-result');
    result?.focus({ preventScroll: true });
    result?.scrollIntoView({ block: 'start' });
  }
  return (
    <div className="ft-layout">
      <div className="ft-form">
        <div className="ft-row">
          <h2>On my plate</h2>
          <button className="ft-clear" onClick={() => load({})}>
            <RotateCcw size={15} /> Clear
          </button>
        </div>
        {valid && (
          <button type="button" className="ft-jump" onClick={jump}>
            See totals · {fmt(totals(plate).kcal)} kcal · {dec(totals(plate).protein)} g protein ↓
          </button>
        )}
        <div className="ft-search">
          <label>
            <Search size={18} />
            <input
              type="search"
              aria-label="Search foods"
              placeholder={'Search ' + foodIds.length + ' foods, e.g. roti'}
              value={term}
              onFocus={() => setOpen(true)}
              onClick={() => setOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
              }}
              onChange={(e) => {
                setTerm(e.target.value);
                setOpen(true);
              }}
            />
          </label>
          <button
            className="ft-icon"
            onClick={() => setOpen(!open)}
            aria-label="Browse foods"
            aria-expanded={open}
          >
            <ChevronDown size={18} />
          </button>
        </div>
        {open && (
          <div className="ft-options">
            {matches.map((id) => (
              <button
                key={id}
                onClick={() => load({ ...plate, [id]: Math.min(5000, (plate[id] || 0) + foods[id].grams) })}
              >
                <span>
                  {foods[id].name}
                  <small>
                    {foods[id].serving} · {foods[id].grams} g
                  </small>
                </span>
                <Plus size={18} />
              </button>
            ))}
            {!matches.length && <p>No matches. Try “rice”, “paneer” or “egg”.</p>}
          </div>
        )}
        <div className="ft-presets">
          <span>Try a plate</span>
          <button onClick={() => load(dosaPlate)}>2 dosas + 2 eggs</button>
          <button onClick={() => load({ rice: 158, dal: 150, veg: 150 })}>Rice + dal</button>
        </div>
        {ids.map((id) => (
          <Ingredient
            key={version + id}
            id={id}
            amount={plate[id]!}
            setAmount={(n) => change({ ...plate, [id]: n })}
            remove={() => {
              const next = { ...plate };
              delete next[id];
              change(next);
            }}
          />
        ))}
        {!ids.length && <p>Add foods above or start with a sample plate.</p>}
        <p className="ft-note">
          Change grams or servings to match your portion. Include any extra oil or ghee separately.
        </p>
      </div>
      {valid ? (
        <Result i={2}>
          <PlateTotals plate={plate} />
          <Link to={route(5)}>
            Build another meal <ArrowRight size={16} />
          </Link>
        </Result>
      ) : (
        <Empty i={2} />
      )}
    </div>
  );
}
function Builder({ edit }: { edit: (p: Plate) => void }) {
  const [pref, setPref] = useState(0),
    [meal, setMeal] = useState(0),
    [baseIndex, setBaseIndex] = useState(0);
  const [kcal, setKcal] = useState('500'),
    [grams, setGrams] = useState('30');
  const [list, setList] = useState<ReturnType<typeof suggestions>>([]),
    [pick, setPick] = useState(0);
  const bases = staples(meal === 0);
  const chosen = list[pick]?.plate;
  function submit(e: FormEvent) {
    e.preventDefault();
    setList(
      suggestions({
        preference: pref,
        breakfast: meal === 0,
        kcal: +kcal,
        grams: +grams,
        staple: bases[baseIndex],
      }),
    );
    setPick(0);
  }
  function reset() {
    setPref(0);
    setMeal(0);
    setBaseIndex(0);
    setKcal('500');
    setGrams('30');
    setList([]);
    setPick(0);
  }
  return (
    <div className="ft-layout">
      <form className="ft-form" onSubmit={submit} onChange={() => setList([])}>
        <h2>Make it yours</h2>
        <Select label="Dietary preference" rows={preferences} value={pref} set={setPref} />
        <div className="ft-fields">
          <Select
            label="Meal"
            rows={['Breakfast', 'Lunch or dinner']}
            value={meal}
            set={(n) => {
              setMeal(n);
              setBaseIndex(0);
            }}
          />
          <Select
            label="Start with"
            rows={bases.map((id) => foods[id].name)}
            value={baseIndex}
            set={setBaseIndex}
          />
          <NumberInput label="Meal calories" unit="kcal" min={250} max={1200} value={kcal} set={setKcal} />
          <NumberInput label="Meal protein" unit="g" min={10} max={80} value={grams} set={setGrams} />
        </div>
        <p className="ft-note">
          These are sample targets for one meal. Check ingredients for allergies. For plant-based meals, use
          oil instead of ghee and dairy-free batter.
        </p>
        <Submit text="Build my meal" reset={reset} />
      </form>
      {chosen ? (
        <Result i={5}>
          <PlateTotals plate={chosen} />
          <p>
            Option {pick + 1} of {list.length} · Target {kcal} kcal and {grams} g protein. Portions are
            approximate.
          </p>
          <button type="button" className="ft-swap" onClick={() => setPick((pick + 1) % list.length)}>
            <RotateCcw size={16} /> Swap protein
          </button>
          <button type="button" className="ft-swap" onClick={() => edit(chosen)}>
            Edit portions <ArrowRight size={16} />
          </button>
        </Result>
      ) : (
        <Empty i={5} />
      )}
    </div>
  );
}
function Method({ i }: { i: number }) {
  return (
    <details className="ft-method">
      <summary>
        How we calculate this <Plus size={17} />
      </summary>
      {(i === 0 || i === 3) && (
        <p>
          We use the <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/">Mifflin–St Jeor equation</a> for
          resting energy, then multiply by a rough activity factor of 1.2 to 1.9. Individual energy needs
          vary.
        </p>
      )}
      {i === 0 && (
        <p>We use a 10% reduction for gradual loss and a 5% increase for gradual gain, where appropriate.</p>
      )}
      {i === 3 && (
        <p>
          We move up to 4% extra to each lifting day and spread the difference over rest days. This is an
          optional schedule. It cannot predict how much muscle you will gain or fat you will lose.
        </p>
      )}
      {(i === 1 || i === 3) && (
        <p>
          We use 0.8–1 g/kg for general health, 1.2–1.6 for active adults and 1.6–2 for strength training. See{' '}
          <a href="https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/">
            NIH guidance on sports nutrition
          </a>
          . Actual needs vary with body composition and training.
        </p>
      )}
      {i === 4 && (
        <p>
          <a href="https://www.cdc.gov/bmi/about/index.html">BMI</a> is weight in kg divided by height in
          metres squared. FFMI uses fat-free mass instead, calculated as weight × (1 − body fat % ÷ 100). Both
          are unadjusted estimates and cannot diagnose health conditions.
        </p>
      )}
      {(i === 2 || i === 5) && (
        <p>
          Portions are examples. We scale calories and nutrients by edible weight. Compare simple ingredients
          with <a href="https://fdc.nal.usda.gov/">USDA FoodData Central</a> or your package label. Mixed
          dishes are recipe estimates. Batter, cooking fat and water content can change the totals. The bar
          shows the relative energy from protein, carbs and fat using 4, 4 and 9 kcal per gram.
        </p>
      )}
      {i === 5 && (
        <p>
          We compare portions of your staple, a side and a protein source. We rank them by the sum of relative
          differences from both targets. Some goals may be far from the available combinations.
        </p>
      )}
    </details>
  );
}
export function FitnessTools() {
  const { slug } = useParams();
  const { pathname, search } = useLocation();
  const go = useNavigate();
  const i = tools.findIndex((t) => t.slug === slug),
    current = tools[i];
  const [values, update] = useState<Measures>(initial),
    [plate, setPlate] = useState<Plate>({});
  const page = useRef<HTMLElement>(null),
    previous = useRef(pathname);
  useEffect(() => {
    if (slug === 'indian-food-calculator' && new URLSearchParams(search).get('plate') === 'dosa')
      setPlate(dosaPlate);
  }, [slug, search]);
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
          'Estimate calories and protein, check BMI and FFMI, count Indian foods, plan body recomposition and build meals. Six free fitness tools with no sign-up.'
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
      <main className="ft" tabIndex={-1} ref={page}>
        <div className="ft-shell">
          {!current ? (
            <Grid />
          ) : (
            <>
              <Switcher i={i} />
              <div className={'ft-guide ft-tone-' + i}>
                <Art i={i} />
                <div>
                  <h1>{current.name}</h1>
                  <p>{current.description}</p>
                </div>
              </div>
              {i === 2 ? (
                <Counter plate={plate} change={setPlate} />
              ) : i === 5 ? (
                <Builder
                  edit={(p) => {
                    setPlate(p);
                    go(route(2));
                  }}
                />
              ) : (
                <Calculator key={'calculator-' + i} i={i} values={values} update={update} />
              )}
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
              Free to use. No sign-up. Your entries stay on this page.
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
