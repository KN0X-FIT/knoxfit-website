import { blogPosts as archive, type BlogPost } from './blogPosts';

const guides: BlogPost[] = [
  {
    id: '9', slug: '100g-protein-without-powder',
    title: 'How to Eat 100g of Protein Without Powder',
    excerpt: 'Build a day with about 100 g of protein using four ordinary meals. See portion sizes, vegetarian swaps and a quick way to check your food labels.',
    author: 'KN0X-FIT Team', date: '2027-01-02', readTime: '3 min read',
    category: 'Nutrition', tags: ['protein', 'meal planning'],
    image: '/media/blog-budget-protein.webp', width: 800, height: 400,
    content: `
      <p>It’s 8 pm. You have 45 grams of protein left to fit into dinner and very little appetite. Tomorrow, try moving some of that protein to the meal you usually rush through. A bowl of high-protein yoghurt at breakfast can make dinner much easier.</p>
      <p>The day below adds up to <strong>about 100 g from the foods listed</strong>. It’s an example for adults who want to see what the numbers look like on a plate. Your target may be different. Use the <a href="/tools/protein-calculator/">protein calculator</a> to estimate a range for your weight and activity.</p>
      <h2 id="four-meals">What does 100 g look like in four meals?</h2>
      <table>
        <caption>Protein from the main ingredients</caption>
        <thead><tr><th scope="col">Meal</th><th scope="col">What to put on the plate</th><th scope="col">Protein</th></tr></thead>
        <tbody>
          <tr><th scope="row">Breakfast</th><td>200 g Greek yoghurt with 25 g roasted peanuts</td><td>26.5 g</td></tr>
          <tr><th scope="row">Lunch</th><td>100 g grilled, skinless chicken breast, weighed after cooking</td><td>32 g</td></tr>
          <tr><th scope="row">Snack</th><td>200 ml cow’s milk and 100 g Greek yoghurt, blended with fruit if you like</td><td>17 g</td></tr>
          <tr><th scope="row">Dinner</th><td>2 large eggs with 120 g drained canned chickpeas, tomato and spices</td><td>25 g</td></tr>
        </tbody>
        <tfoot><tr><th scope="row" colspan="2">Approximate total</th><td>100.5 g</td></tr></tfoot>
      </table>
      <p>Use this as the protein part of your meals. Add vegetables, fruit, rice, roti or other grains and fats to suit your needs. Those extras can add more protein. This example does not set a calorie target or cover every nutrient you need.</p>
      <h2 id="vegetarian-lunch">What if you don’t eat chicken?</h2>
      <p>For a vegetarian lunch, combine <strong>200 g firm tofu</strong> labelled 12 g protein per 100 g with <strong>100 g drained lentils</strong>. That’s 24 g from tofu plus about 8 g from lentils. Crumble the tofu into a hot pan with cumin, onion and chilli, then fold in the lentils. For an egg-free dinner, replace the eggs with 150 g Greek yoghurt labelled 10 g per 100 g, served as cucumber raita.</p>
      <h2 id="label-check">The label check that changes the total</h2>
      <p>Multiply the grams you eat by the protein per 100 g, then divide by 100. A 200 g bowl of yoghurt labelled 4 g per 100 g gives you 8 g. The same bowl at 10 g per 100 g gives you 20 g. That one difference changes breakfast by 12 g. Regular curd and strained yoghurt can vary considerably.</p>
      <p>Match the label to the food you weigh. For dal, use the amount of lentils in the whole pot and divide by the number of equal servings. Water changes the weight of the dish. It adds no protein.</p>
      <h2 id="right-target">Do you need exactly 100 g?</h2>
      <p>No. A review of resistance training studies in healthy adults found that extra protein above roughly 1.6 g per kg per day offered little additional lean mass benefit on average. For a 70 kg lifter, that works out to 112 g. It’s a research average, not a minimum. If you have kidney disease or a prescribed diet, ask your clinician about your own target.</p>
      <p>For more affordable options, see <a href="/blog/building-muscle-on-budget/">building muscle on a budget</a>. A coach can also <a href="/diet-guide/">adapt a diet plan to the foods you buy</a>.</p>
      <h2 id="sources">Sources and estimates</h2>
      <p>Portion estimates come from the <a href="https://www.kentcht.nhs.uk/leaflet/protein-guide-for-patients/">Kent Community Health NHS protein guide</a> and the <a href="https://www.uhsussex.nhs.uk/resources/protein-fact-sheet/">University Hospitals Sussex food table</a>. We used the latter for eggs and drained pulses. Tofu is an example label. See also <a href="https://pubmed.ncbi.nlm.nih.gov/28698222/">Morton and colleagues’ review of 49 trials</a>.</p>
    `,
  },
  {
    id: '8', slug: 'when-to-increase-weights',
    title: 'When to Increase Weights in the Gym',
    excerpt: 'Use an 8–12 rep range to decide when to lift more. Follow a dumbbell row example and download a free workout log for your next four sessions.',
    author: 'KN0X-FIT Team', date: '2027-01-02', readTime: '3 min read',
    category: 'Strength Training', tags: ['progressive overload', 'workout log'],
    image: '/media/blog-muscle-building-hero.webp', width: 1200, height: 600,
    content: `
      <p>You hit 12 reps on your first set of rows, then manage only nine on the second. Should you pick up a heavier dumbbell? <strong>Keep the same weight for now.</strong> If you’re working in an 8–12 rep range, try adding a clean rep to that second set next time.</p>
      <h2 id="add-reps-first">A simple way to progress</h2>
      <p>Pick one movement you already know. After warming up, choose a weight you can lift for at least eight controlled reps with a couple more in reserve. Do two working sets. Keep your rest period, setup and range of motion similar each time so your numbers mean something.</p>
      <p>Once both sets reach 12 with one or two good reps still possible, try the smallest practical increase next time. This is called <strong>double progression</strong>. First you add repetitions, then you add weight. There’s no need to test your limit every workout.</p>
      <h2 id="four-sessions">Four sessions with a one-arm dumbbell row</h2>
      <table>
        <caption>Illustrative log for one side, with two minutes of rest</caption>
        <thead><tr><th scope="col">Session</th><th scope="col">Load</th><th scope="col">Reps</th><th scope="col">Next step</th></tr></thead>
        <tbody>
          <tr><th scope="row">1</th><td>10 kg</td><td>12, 9</td><td>Keep 10 kg and aim for 10 on set two.</td></tr>
          <tr><th scope="row">2</th><td>10 kg</td><td>12, 11</td><td>Keep the same setup. Try for one more.</td></tr>
          <tr><th scope="row">3</th><td>10 kg</td><td>12, 12</td><td>Two reps left in both sets. Try 11 kg.</td></tr>
          <tr><th scope="row">4</th><td>11 kg</td><td>10, 8</td><td>Both sets are in range. Stay here.</td></tr>
        </tbody>
      </table>
      <p>In session four you lifted a heavier weight for fewer reps. That’s expected. If one side is weaker, start there and match the number of controlled reps on the other side. The example shows a possible sequence. You might repeat one row for several weeks.</p>
      <h2 id="large-jump">What if the next dumbbell is too heavy?</h2>
      <p>A jump from 10 kg to 12.5 kg is 25%. The American College of Sports Medicine gives 2–10% as a general progression range when you can exceed the prescribed reps. Look for a smaller increment, or extend your range to 15 controlled reps before trying the heavier pair. If the heavier weight makes you twist, shorten the movement or fall below eight reps, go back down.</p>
      <h2 id="workout-log">Free four-session workout log</h2>
      <p><a href="/workout-log.csv" download>Download the workout log (CSV)</a> and open it in your spreadsheet app. Copy the four blank rows for each exercise you want to track. Enter the weight per dumbbell consistently, note how many good reps you had left and write one instruction for next time.</p>
      <p>If performance falls once, check your rest, sleep and setup before changing the plan. Stop for sharp pain. If pain persists, get individual advice from a qualified health professional.</p>
      <p>Choose your training days with our <a href="/blog/2-3-4-day-workout-split/">workout split comparison</a> or get a <a href="/custom-workout-plan/">training plan for the equipment you have</a>.</p>
      <h2 id="sources">Training references</h2>
      <p>The <a href="https://www.cdc.gov/physical-activity-basics/adding-adults/what-counts.html">CDC guide to strengthening activities</a> explains sets and reps. The <a href="https://pubmed.ncbi.nlm.nih.gov/19204579/">ACSM position stand on progression</a> describes load increases. The two-set example is one practical way to apply these principles.</p>
    `,
  },
  {
    id: '7', slug: 'how-to-track-body-recomposition',
    title: 'How to Track Body Recomposition in 4 Weeks',
    excerpt: 'Weight staying the same? Use a four-week example to compare waist measurements, strength and weight trends before changing your training or food.',
    author: 'KN0X-FIT Team', date: '2027-01-02', readTime: '3 min read',
    category: 'Body Recomposition', tags: ['body recomposition', 'training progress'],
    image: '/media/blog-physical-strength-hero.webp', width: 1200, height: 600,
    content: `
      <p>You’ve lifted twice a week for a month. Your jeans feel looser and you can do three more push-ups, but your weight is the same. Before cutting food or adding workouts, look at <strong>three trends together</strong>. A single weigh-in can’t tell you how much muscle or fat you have.</p>
      <h2 id="three-measures">What to measure each week</h2>
      <ol>
        <li><strong>Waist.</strong> Find the bottom of your ribs and the top of your hips. Place the tape halfway between them, level and snug without pressing into the skin. Breathe out normally, then read the tape. Use the same spot and time of day each week.</li>
        <li><strong>Training.</strong> Pick one repeatable movement. Record the weight, reps, sets and effort. For push-ups, keep the same hand height and depth. Twelve reps against a kitchen counter and eight on the floor are different tests.</li>
        <li><strong>Weight, if useful to you.</strong> Use the same scale under similar conditions. If you weigh in on three mornings, add the numbers and divide by three. Compare weekly averages. Skip weighing if it makes eating or training stressful.</li>
      </ol>
      <h2 id="example">What four weeks might look like</h2>
      <table>
        <caption>Illustrative example with the same push-up setup and effort</caption>
        <thead><tr><th scope="col">Week</th><th scope="col">Mean weight</th><th scope="col">Waist</th><th scope="col">Push-ups</th></tr></thead>
        <tbody>
          <tr><th scope="row">1</th><td>75.0 kg</td><td>86 cm</td><td>8</td></tr>
          <tr><th scope="row">2</th><td>75.4 kg</td><td>86 cm</td><td>9</td></tr>
          <tr><th scope="row">3</th><td>74.9 kg</td><td>85.5 cm</td><td>9</td></tr>
          <tr><th scope="row">4</th><td>75.1 kg</td><td>85 cm</td><td>11</td></tr>
        </tbody>
      </table>
      <p>The average moved just 0.1 kg. The waist reading fell by 1 cm and performance improved. That pattern is consistent with progress, though tape placement, digestion and practice can all affect these numbers. Four weeks is a useful time to review your routine. It cannot prove a particular amount of fat loss or muscle gain.</p>
      <h2 id="next-week">What should you change next week?</h2>
      <p><strong>Strength is improving and your waist is steady or smaller.</strong> Keep your current routine for another few weeks. Record your next workout in the <a href="/blog/when-to-increase-weights/#workout-log">free training log</a>.</p>
      <p><strong>Everything is flat.</strong> Check the sessions you actually completed. If you planned four and usually managed two, try a <a href="/blog/2-3-4-day-workout-split/#two-days-full-body-both-times">two-day full-body schedule</a>. Keep other variables steady while you test it.</p>
      <p><strong>Performance is falling and you feel drained.</strong> Review sleep, food intake and recovery before adding more work. Seek medical advice for persistent fatigue or unexplained weight changes.</p>
      <h2 id="calculator">Can a calculator tell if you gained muscle?</h2>
      <p>No. Our <a href="/tools/body-recomposition/">body recomposition calculator</a> estimates how to distribute calories and protein across training and rest days. Compare its suggested week with your actual schedule. If you move a workout from Friday to Sunday, move that training day’s plan with it.</p>
      <h2 id="sources">Evidence and limits</h2>
      <p><a href="https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity">NICE guidance</a> explains where to place the tape. A <a href="https://pubmed.ncbi.nlm.nih.gov/34536199/">systematic review of resistance training in healthy adults</a> found average reductions in body fat compared with no training. The authors also found that the measurement method affected the results.</p>
    `,
  },
];

export const blogPosts = [...guides, ...archive];
export const isGuide = (post: BlogPost) => guides.includes(post);
