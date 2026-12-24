# KN0X-FIT plan finder

The [fitness plan finder](https://kn0x.fit/plan-finder/) helps a visitor build a sample week and choose how much coaching they want. A completed questionnaire is anonymous to the coach. Anyone who wants a conversation can send a WhatsApp draft. People ready to enrol can use the existing intake form. Visitors still exploring can register separately for the existing PDF.

## What to measure

The main outcome is **new coaching conversations per 100 finder visitors**. Count a conversation when a person actually sends a relevant message or submits a genuine coaching enquiry. Count repeat contacts once. Track paid enrolments from those conversations separately. The site cannot confirm that a visitor sent a message inside WhatsApp or submitted an external Google Form.

| Signal | Meaning | Where to check |
| --- | --- | --- |
| Visitors | People viewing `/plan-finder/` | GA4 Pages and screens, by page path |
| `plan_finder_start` | First answer on this page load | GA4 Events |
| `plan_finder_complete` | First time results appeared on this page load | GA4 Events |
| `coaching_enquiry_click` | Opened a contact route. Filter by finder page and method | GA4 Events |
| `plan_finder_preview` | Chose the optional preview from the result | GA4 Events |
| `generate_lead` with `free_plan_signup` | The existing endpoint confirmed a PDF registration | Registration sheet and GA4 |
| Qualified conversations | Received enquiry with a goal and interest in coaching | WhatsApp inbox and actual intake responses |
| Paid starts | A new client paid for coaching | Actual enrolment records |

GA4 needs the existing site tag to load. Analytics blockers and consent choices can reduce counts. Use session source and medium for acquisition. To see the extra page-entry label in reports, register `finder_source` as an event-scoped custom dimension. The label recognises selected campaign sources or the referring page. It does not identify a person or establish first-touch attribution. Google Form clicks use the existing site-wide handler. The finder does not save people's answers or pass them to GA4. Opening WhatsApp shares the draft with WhatsApp. The visitor decides whether to send it to the coach.

## Four weeks without ad spend

Use a distinct [Instagram bio link](https://kn0x.fit/plan-finder/?utm_source=instagram&utm_medium=organic_social&utm_campaign=plan_finder&utm_content=bio), [Facebook page link](https://kn0x.fit/plan-finder/?utm_source=facebook&utm_medium=organic_social&utm_campaign=plan_finder&utm_content=page) or [WhatsApp referral link](https://kn0x.fit/plan-finder/?utm_source=whatsapp&utm_medium=referral&utm_campaign=plan_finder) when publishing. Keep personal details out of campaign tags.

1. **Week 1.** Record visits, starts, completions, messages received and paid starts by source. Use the same call to action on both social channels. “Only have two days to train? Build a sample week around the time you actually have.”
2. **Week 2.** Show two real examples from the [two, three and four day training guide](https://kn0x.fit/blog/2-3-4-day-workout-split/). Give one useful idea in each post and send readers to the finder. Use a distinct `utm_content` per post. Keep the offer and price consistent.
3. **Week 3.** Answer the most common question received from visitors in a short post. For people who contact the coach, reply to their actual obstacle and ask one question. For example, “You mentioned busy weeks. Which two days can you usually protect for training?” Avoid adding download contacts to a marketing list without permission.
4. **Week 4.** Compare qualified conversations and paid starts by source, along with raw counts. If few people start, test a clearer promise. If they start but leave, review the questions. If they finish but rarely message, check whether the price and support match their expectations. If they message but rarely join, review the conversation and programme fit.

Treat small samples and comparisons across different weeks as directional. For a controlled test, randomise the headline only, keep the same audience and offer, choose the sample size and end date in advance and compare new coaching enquiries per visitor. Keep both versions honest. Avoid claiming a lift from a handful of clicks.

## Evidence and scope

| Source | Application |
| --- | --- |
| [Alex Hormozi, 9:01 and 26:54](https://youtu.be/Mst4hreQYl0?t=541) | Solve a narrow problem first. Give a sample week, then make the next step towards paid coaching clear. |
| [Daniel Priestley, 0:46, 4:17 and 8:19](https://youtu.be/az1Zh-FNSno?t=46) | Open with a common frustration and adapt the result to the visitor. Five choices cover goals, availability, obstacles, support and timing. This is a coaching match, with no diagnostic score or upfront contact requirement. |
| [Jordan Platten, 0:43 and 5:15](https://youtu.be/YiW9t8TI8wA?t=315) | Qualify before following up. For consumer fitness, use visitor-supplied context in an editable enquiry. The video covers B2B prospecting. Scraping, list buying and automated outreach are outside this workflow. |
| [Dvir and Gafni, 2018](https://doi.org/10.28945/4016) | Shorter landing pages received more email conversions in their commercial experiments. The finder puts the first question immediately beside the offer. This study measured email capture, not coaching purchases. |
| [Seckler et al., CHI 2014](https://doi.org/10.1145/2556288.2557265) | A controlled eye-tracking study of 65 people found faster completion, fewer attempts and higher satisfaction with a bundle of form improvements. The finder uses labelled choices, visible progress and editable answers. The study did not isolate a best question count. |
| [Planning interventions for physical activity, 2022](https://pubmed.ncbi.nlm.nih.gov/35742582/) | The review included 41 trials and pooled 35. Action and coping plans informed the schedule and fallback step. The outcome was physical activity, so it does not demonstrate a sales effect. |

## Regression checks

Run `npm run build`, then `node scripts/check-plan-finder.mjs`. The checks cover every combination, message encoding, source filtering, internal destinations, the PDF, analytics failure and simulated signup responses. No live signup is required. After a release, check the desktop and phone layouts and use the message preview to verify routing without sending a message.
