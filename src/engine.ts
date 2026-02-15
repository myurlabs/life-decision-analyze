import type { DecisionAnalysis, DecisionFormData, DecisionOption, UserProfile } from './types';

function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

const categoryData: Record<string, {
  riskFactors: string[];
  commonPros: string[][];
  commonCons: string[][];
  projectionTemplates: { year1: string; year3: string; year5: string; year10: string }[];
}> = {
  career: {
    riskFactors: ['Market demand volatility', 'Skill obsolescence rate', 'Industry disruption potential', 'Geographic limitations'],
    commonPros: [
      ['High earning potential', 'Strong job market demand', 'Remote work flexibility', 'Clear advancement path'],
      ['Stable industry', 'Good work-life balance', 'Strong benefits packages', 'Low automation risk'],
      ['Creative fulfillment', 'Entrepreneurial freedom', 'Unlimited income ceiling', 'Portfolio diversification'],
    ],
    commonCons: [
      ['High initial learning curve', 'Competitive market entry', 'Requires continuous upskilling', 'Potential burnout risk'],
      ['Slower salary growth', 'Limited advancement ceiling', 'May feel unfulfilling long-term', 'Geographic restrictions'],
      ['Income instability', 'No employer benefits', 'High stress levels', 'Requires self-discipline'],
    ],
    projectionTemplates: [
      { year1: 'Building foundational skills and entry-level positioning. Expected income: entry-level range.', year3: 'Mid-level competency achieved. Income growth of 30-60%. Professional network established.', year5: 'Senior-level positioning possible. Income potential doubles from start. Industry reputation building.', year10: 'Leadership/expert level. Top 20% earner potential. Multiple career pivot options available.' },
      { year1: 'Stable employment secured. Learning organizational dynamics. Modest income growth.', year3: 'Promoted 1-2 levels. Income growth of 20-40%. Specialized expertise developing.', year5: 'Management track or deep specialization. Income growth of 50-80%. Strong job security.', year10: 'Senior management or recognized specialist. Comfortable income. Strong retirement contributions.' },
      { year1: 'Initial struggle phase. Building client base/product. Income may be below previous levels.', year3: 'Business stabilizing. Revenue growing 15-30% annually. Team potentially expanding.', year5: 'Established business/brand. Income potentially 2-5x employed equivalent. Considering scaling.', year10: 'Mature business or successful exit. Wealth accumulation phase. Multiple income streams.' },
    ],
  },
  finance: {
    riskFactors: ['Market volatility', 'Inflation erosion', 'Liquidity constraints', 'Regulatory changes'],
    commonPros: [
      ['High potential returns (8-15% annually)', 'Compound growth over time', 'Portfolio diversification', 'Tax advantages available'],
      ['Capital preservation', 'Predictable returns (3-6%)', 'High liquidity', 'Low management effort'],
      ['Tangible asset ownership', 'Rental income potential', 'Inflation hedge', 'Leverage opportunities'],
    ],
    commonCons: [
      ['Potential for significant losses', 'Requires active monitoring', 'Emotional decision-making risk', 'Market timing difficulty'],
      ['Returns may not beat inflation', 'Opportunity cost of higher-growth options', 'Low excitement factor', 'Limited wealth building'],
      ['High capital requirement', 'Illiquid investment', 'Management headaches', 'Market cycle dependency'],
    ],
    projectionTemplates: [
      { year1: 'Portfolio established. Expect 5-12% return with moderate volatility. Dollar-cost averaging recommended.', year3: 'Compound growth building. Portfolio value up 15-40%. Dividend reinvestment accelerating returns.', year5: 'Significant wealth accumulation if disciplined. Portfolio could double with 10% avg returns.', year10: 'Substantial wealth built. Portfolio potentially 2.5-4x initial investment. Financial independence closer.' },
      { year1: 'Stable returns of 3-5%. Emergency fund fully secured. No significant growth but capital preserved.', year3: 'Steady accumulation. Total returns 10-16%. Inflation-adjusted returns modest but positive.', year5: 'Solid savings foundation. Consider gradually increasing risk allocation for growth.', year10: 'Substantial savings but may lag behind inflation-adjusted targets. Review strategy.' },
      { year1: 'Property acquired. Initial costs high (closing, repairs). Cash flow may be negative initially.', year3: 'Property appreciating 3-8%. Rental income covering mortgage. Equity building steadily.', year5: 'Significant equity accumulated. Positive cash flow established. Consider refinancing or expanding.', year10: 'Substantial real estate equity. Multiple properties possible. Passive income stream established.' },
    ],
  },
  education: {
    riskFactors: ['ROI uncertainty', 'Opportunity cost of time', 'Student debt burden', 'Credential devaluation'],
    commonPros: [
      ['Higher lifetime earnings (40-80% premium)', 'Network building opportunities', 'Credential recognition', 'Structured learning path'],
      ['Practical skill acquisition', 'Lower cost than traditional education', 'Faster time to market', 'Industry-relevant curriculum'],
      ['Self-paced flexibility', 'Minimal financial investment', 'Portfolio-based proof of skills', 'Immediate application possible'],
    ],
    commonCons: [
      ['Significant financial investment', '2-6 year time commitment', 'No guarantee of employment', 'Potential debt burden'],
      ['Less recognized by some employers', 'Limited networking opportunities', 'Self-motivation required', 'May miss foundational concepts'],
      ['Lack of structured accountability', 'No formal credential', 'Harder to prove competency', 'Isolation from peers'],
    ],
    projectionTemplates: [
      { year1: 'Full-time study. No income or reduced income. Building knowledge foundation.', year3: 'Degree completion or nearing completion. Internship experience gained. Job search beginning.', year5: 'Employed in field. Student loan repayment underway. Income recovering and growing.', year10: 'Education ROI realized. Income premium over non-degree peers. Loans potentially paid off.' },
      { year1: 'Bootcamp/certification completed. Job search active. Portfolio building.', year3: 'Employed 1-2 years. Practical experience compensating for shorter education. Income growing.', year5: 'Experienced professional. Income comparable to degree holders in many cases.', year10: 'Established career. Continuous learning maintaining relevance. Strong practical expertise.' },
      { year1: 'Self-study ongoing. Building projects and portfolio. Networking through communities.', year3: 'Skill level comparable to junior professionals. Freelance or entry-level work possible.', year5: 'Growing expertise through practice. Income building from diverse sources.', year10: 'Self-taught expert in niche. Portfolio speaks for itself. Unique perspective valued.' },
    ],
  },
  relocation: {
    riskFactors: ['Cost of living adjustment', 'Social isolation risk', 'Career disruption', 'Cultural adaptation'],
    commonPros: [
      ['Higher salary potential', 'Better career opportunities', 'Professional growth', 'Industry hub access'],
      ['Lower cost of living', 'Better quality of life', 'Closer to family/nature', 'Less stress'],
      ['New experiences and growth', 'Cultural enrichment', 'Fresh start opportunity', 'Expanded worldview'],
    ],
    commonCons: [
      ['Higher cost of living', 'Away from support network', 'Competitive job market', 'Adjustment stress'],
      ['Fewer career opportunities', 'Lower salary potential', 'Limited amenities', 'Professional isolation'],
      ['Language/cultural barriers', 'Legal/visa complexities', 'Far from family', 'Uncertain job market'],
    ],
    projectionTemplates: [
      { year1: 'Settling in phase. Higher expenses from moving. Building new network. Job market navigation.', year3: 'Established in new location. Income adjusted. Social circle forming. Career trajectory improving.', year5: 'Fully integrated. Career benefiting from location. Potentially own property. Strong local network.', year10: 'Location advantage fully realized. Wealth building from higher income. Community roots established.' },
      { year1: 'Immediate cost savings. Adjusting to slower pace. Remote work or local employment secured.', year3: 'Financial position improved. Quality of life higher. Career adapted to new market.', year5: 'Significant savings accumulated. Property ownership more accessible. Work-life balance optimized.', year10: 'Strong financial position from lower costs. Community ties deep. Consider if growth opportunities sufficient.' },
      { year1: 'Adventurous but challenging. Cultural adjustment ongoing. Professional identity rebuilding.', year3: 'Bilingual/bicultural competency developing. Unique career positioning. Network spans multiple regions.', year5: 'Globally competitive professional. Multiple location options. Rich personal experience.', year10: 'International experience highly valued. Leadership potential from diverse background. Multiple "home bases".' },
    ],
  },
  business: {
    riskFactors: ['Market validation uncertainty', 'Capital burn rate', 'Competition intensity', 'Regulatory environment'],
    commonPros: [
      ['Unlimited income potential', 'Full creative control', 'Equity value building', 'Tax advantages'],
      ['Proven business model (franchise/existing)', 'Established brand recognition', 'Training and support', 'Lower failure risk'],
      ['Low startup costs', 'Flexible scheduling', 'Location independence', 'Quick market testing'],
    ],
    commonCons: [
      ['High failure rate (60% within 5 years)', 'Personal financial risk', 'Extreme time commitment', 'No guaranteed income'],
      ['High initial investment', 'Limited autonomy', 'Ongoing royalty fees', 'Restricted territory'],
      ['Limited scalability initially', 'Income ceiling without scaling', 'Isolation', 'Wearing all hats'],
    ],
    projectionTemplates: [
      { year1: 'Startup phase. Revenue building. Likely operating at a loss. Product-market fit testing.', year3: 'Revenue growing if product-market fit achieved. Break-even possible. Team of 3-10.', year5: 'Profitable if successful. Revenue 5-20x year 1. Considering funding or scaling.', year10: 'Established company or exit. Revenue potentially 50-100x year 1 if successful. Wealth creation event possible.' },
      { year1: 'Franchise established. Following proven playbook. Revenue matching projections ±20%.', year3: 'Operational efficiency improving. Profitability increasing. Considering second location.', year5: 'Multi-unit ownership possible. Passive income from first location. Stable cash flow.', year10: 'Portfolio of locations. Semi-passive income. Significant equity value for potential sale.' },
      { year1: 'Freelance/consulting revenue growing. Client base of 5-15. Income replacing 50-100% of salary.', year3: 'Established reputation. Premium pricing possible. Revenue stable and growing.', year5: 'Productizing services or hiring. Income 2-3x employee equivalent. Flexibility maintained.', year10: 'Lifestyle business or scaled agency. Passive income components. Multiple revenue streams.' },
    ],
  },
  relationship: {
    riskFactors: ['Emotional impact', 'Financial entanglement', 'Social network effects', 'Long-term compatibility'],
    commonPros: [
      ['Emotional support and companionship', 'Shared financial burden', 'Family building potential', 'Personal growth through partnership'],
      ['Independence and self-discovery', 'Financial autonomy', 'Career focus opportunity', 'No compromise on lifestyle'],
      ['Fresh perspective on relationships', 'Learning from past experiences', 'New social circles', 'Personal reinvention'],
    ],
    commonCons: [
      ['Loss of some independence', 'Compromise required', 'Risk of codependency', 'Financial entanglement'],
      ['Potential loneliness', 'Missing shared experiences', 'Social pressure', 'Single-income challenges'],
      ['Emotional vulnerability', 'Comparison to past relationships', 'Trust rebuilding required', 'Time and energy investment'],
    ],
    projectionTemplates: [
      { year1: 'Deepening connection. Establishing shared routines. Navigating differences.', year3: 'Partnership solidified. Major life decisions (home, family) being made together.', year5: 'Established life partnership. Shared assets and goals. Family possibly growing.', year10: 'Long-term partnership benefits compounding. Emotional security. Shared wealth building.' },
      { year1: 'Adjustment period. Self-discovery and independence. Building solo routines.', year3: 'Confident independence. Career and personal goals advanced. Social life rebuilt.', year5: 'Self-sufficient and secure. Clear sense of identity. Open to opportunities.', year10: 'Strong individual. Relationship choices made from confidence, not need.' },
      { year1: 'Exciting but uncertain. Learning new dynamics. Comparing to past.', year3: 'New relationship patterns established. Growth from past lessons.', year5: 'Mature partnership built on self-awareness. Stronger foundation.', year10: 'Evolved relationship skills. Deep, intentional connection.' },
    ],
  },
  health: {
    riskFactors: ['Physical limitations', 'Medical costs', 'Time commitment', 'Sustainability of changes'],
    commonPros: [
      ['Improved energy and productivity', 'Reduced long-term medical costs', 'Better mental health', 'Increased lifespan'],
      ['Quick results visible', 'Structured program', 'Professional guidance', 'Accountability'],
      ['Sustainable lifestyle change', 'Low cost', 'Flexible scheduling', 'Holistic improvement'],
    ],
    commonCons: [
      ['Requires consistent effort', 'Initial discomfort', 'Time away from other priorities', 'Potential for injury'],
      ['Higher cost', 'Dependency on external motivation', 'May not address root causes', 'One-size-fits-all risk'],
      ['Slower results', 'Self-motivation required', 'Information overload', 'Risk of inconsistency'],
    ],
    projectionTemplates: [
      { year1: 'Habit formation phase. Visible physical changes. Energy improving. Learning what works.', year3: 'Lifestyle transformed. Significant health markers improved. Reduced sick days. Higher productivity.', year5: 'Health as a competitive advantage. Lower insurance costs. Active lifestyle normalized.', year10: 'Chronic disease risk significantly reduced. Quality of life premium over peers. Healthy aging trajectory.' },
      { year1: 'Intensive program results. Weight/fitness goals achieved or progressing. Knowledge gained.', year3: 'Maintaining results if habits continued. Risk of regression if program-dependent.', year5: 'Long-term results depend on independence from program. Self-management skills critical.', year10: 'Sustainable if transitioned to lifestyle. Otherwise, potential regression to baseline.' },
      { year1: 'Gradual improvement. Building sustainable habits. Small wins accumulating.', year3: 'Consistent improvement curve. Habits deeply ingrained. Holistic health improvement.', year5: 'Lifestyle fully aligned with health goals. Resilient to setbacks. Natural maintenance.', year10: 'Exemplary health for age bracket. Low medical costs. High quality of life.' },
    ],
  },
  other: {
    riskFactors: ['Uncertainty of outcome', 'Resource commitment', 'Opportunity cost', 'External dependencies'],
    commonPros: [
      ['Potential for significant positive change', 'Personal growth opportunity', 'Alignment with values', 'New possibilities unlocked'],
      ['Safe and predictable outcome', 'Minimal disruption', 'Preserved current advantages', 'Time to gather more information'],
      ['Balanced approach', 'Reduced risk through diversification', 'Flexibility maintained', 'Incremental progress'],
    ],
    commonCons: [
      ['Higher risk of failure', 'Significant resource investment', 'Potential regret if unsuccessful', 'Stress and uncertainty'],
      ['Potential for stagnation', 'Missed opportunities', 'Regret of inaction', 'Falling behind peers'],
      ['Slower progress', 'Lack of full commitment', 'Complexity of managing multiple paths', 'Diluted effort'],
    ],
    projectionTemplates: [
      { year1: 'Initial implementation phase. Learning and adjusting. Early results emerging.', year3: 'Momentum building. Clearer picture of success trajectory. Adjustments made based on data.', year5: 'Significant progress if path is correct. Major milestones achieved. Strategic pivots if needed.', year10: 'Full realization of decision impact. Compounded benefits or clear need to change course.' },
      { year1: 'Stability maintained. Incremental improvements. Low stress but potentially unfulfilling.', year3: 'Steady state. Growth modest. Increasing clarity on whether change is needed.', year5: 'Comfort established but growth plateaued. Decision point on whether to pursue change.', year10: 'Status quo maintained. Risk of obsolescence or missed opportunities becoming apparent.' },
      { year1: 'Multiple small experiments running. Data gathering phase. Flexible positioning.', year3: 'Strongest path identified. Resources consolidating toward best option.', year5: 'Focused execution on proven path. Accelerated progress from informed decision.', year10: 'Benefits of careful early exploration paying off. Well-positioned and confident in direction.' },
    ],
  },
};

function calculateRiskScore(category: string, optionIndex: number, profile: UserProfile | null): number {
  const baseRisks = [
    [45, 25, 65], // First option: moderate-high
    [30, 15, 50], // Second option: moderate-low
    [60, 40, 75], // Third option: higher
  ];

  let base = baseRisks[optionIndex % 3]?.[0] ?? 50;

  // Adjust based on category
  if (category === 'business') base += 15;
  if (category === 'finance') base += 5;
  if (category === 'health') base -= 10;
  if (category === 'education') base -= 5;

  // Adjust based on profile if available
  if (profile) {
    if (profile.savings && parseInt(profile.savings) > 50000) base -= 10;
    if (profile.familySupport === 'strong') base -= 5;
    if (profile.age && parseInt(profile.age) < 30) base -= 5;
    if (profile.age && parseInt(profile.age) > 50) base += 5;
  }

  return Math.max(5, Math.min(95, base + Math.floor(Math.random() * 10) - 5));
}

export function analyzeDecision(form: DecisionFormData, profile: UserProfile | null): DecisionAnalysis {
  const cat = categoryData[form.category] || categoryData.other;

  const options: DecisionOption[] = form.options.filter(o => o.trim()).map((optionName, index) => {
    const riskScore = calculateRiskScore(form.category, index, profile);
    const prosIndex = index % cat.commonPros.length;
    const consIndex = index % cat.commonCons.length;
    const projIndex = index % cat.projectionTemplates.length;

    return {
      name: optionName,
      riskScore,
      pros: cat.commonPros[prosIndex],
      cons: cat.commonCons[consIndex],
      projections: cat.projectionTemplates[projIndex],
      scenarios: {
        best: `If everything goes right with "${optionName}": maximum benefits realized, minimal downsides, ahead of timeline.`,
        average: `Most likely outcome for "${optionName}": steady progress with some setbacks, on-track with projected timeline.`,
        worst: `If things go wrong with "${optionName}": key risks materialize, timeline delays, need to activate contingency plan.`,
      },
    };
  });

  // If no options provided, generate default ones
  if (options.length === 0) {
    for (let i = 0; i < 3; i++) {
      const riskScore = calculateRiskScore(form.category, i, profile);
      const names = ['Bold Action Path', 'Conservative/Safe Path', 'Balanced/Hybrid Approach'];
      options.push({
        name: names[i],
        riskScore,
        pros: cat.commonPros[i % cat.commonPros.length],
        cons: cat.commonCons[i % cat.commonCons.length],
        projections: cat.projectionTemplates[i % cat.projectionTemplates.length],
        scenarios: {
          best: `Best case for ${names[i]}: Exceeds all expectations. Major life improvement achieved.`,
          average: `Average case for ${names[i]}: Solid progress with normal challenges along the way.`,
          worst: `Worst case for ${names[i]}: Key risks materialize. Need to pivot or use backup plan.`,
        },
      });
    }
  }

  const recommendedIndex = options.reduce((best, opt, idx) =>
    opt.riskScore < options[best].riskScore && opt.pros.length >= options[best].pros.length ? idx : best, 0);

  const summary = `Analyzing your decision: "${form.question}" in the ${form.category} category. ${profile ? `Based on your profile (${profile.education}, ${profile.location}), ` : ''}we've evaluated ${options.length} options across risk, future projections, and alignment with your ${form.priorities.length > 0 ? form.priorities.join(', ') : 'stated priorities'}.`;

  const actionPlan = [
    `Step 1: Evaluate your current resources — ${form.budget ? `budget of ${form.budget}` : 'available budget'} and timeline of ${form.timeline || '6-12 months'}.`,
    `Step 2: Begin with the lowest-risk preparatory actions for "${options[recommendedIndex]?.name || 'recommended option'}".`,
    `Step 3: Set 3-month milestones to track progress and validate assumptions.`,
    `Step 4: Build a safety net — ensure 3-6 months of expenses saved before major commitments.`,
    `Step 5: Network with people who've made similar decisions. Gather 3-5 real-world data points.`,
    `Step 6: Make a reversible commitment first. Test before fully committing.`,
    `Step 7: Schedule a 90-day review to assess progress and adjust strategy.`,
    `Step 8: If milestones are met, increase commitment. If not, activate alternative plan.`,
  ];

  const alternatives = [
    `If primary option underperforms after 6 months, consider pivoting to "${options[1]?.name || 'Option 2'}" which has a different risk-reward profile.`,
    `Hybrid approach: Combine elements of your top 2 options to reduce risk while maintaining upside.`,
    `Delay major commitment by 3-6 months while gathering more data and building resources.`,
    `Seek mentorship from someone who faced a similar decision — their experience can reveal hidden factors.`,
  ];

  const assumptions = [
    'Current market/economic conditions remain relatively stable.',
    'Your financial situation doesn\'t change dramatically in the near term.',
    'You have the discipline to follow through on the recommended plan.',
    `Your stated priorities (${form.priorities.join(', ') || 'as described'}) remain consistent.`,
    'External factors (family, health, economy) don\'t create unexpected constraints.',
  ];

  return {
    id: generateId(),
    timestamp: new Date(),
    question: form.question,
    category: form.category,
    summary,
    inputs: [
      `Category: ${form.category}`,
      `Context: ${form.context || 'Not specified'}`,
      `Timeline: ${form.timeline || 'Not specified'}`,
      `Budget: ${form.budget || 'Not specified'}`,
      `Priorities: ${form.priorities.join(', ') || 'Not specified'}`,
    ],
    options,
    recommendedOption: recommendedIndex,
    actionPlan,
    alternatives,
    assumptions,
  };
}
