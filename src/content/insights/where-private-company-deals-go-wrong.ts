import type { Article } from './types';

const article: Article = {
  slug: "where-private-company-deals-go-wrong",
  title: "Where private company deals go wrong: what the published evidence shows",
  metaTitle: "Where Private Company Deals Go Wrong",
  excerpt:
    "Owners often ask me how likely it is that an agreed sale actually completes, and what happens if something turns up afterwards.",
  content: `
      <p><em>By Leo Meggitt, Managing Director, Mastella Advisory</em></p>

      <p>Owners often ask me how likely it is that an agreed sale actually completes, and what happens if something turns up afterwards. I went looking for published evidence on both. The first question has no good answer in the UK data I could find. The second has a fair amount of evidence, mostly from warranty and indemnity insurers.</p>

      <h2>Before completion: a gap in the data</h2>

      <p>I could not find a reliable UK figure for how many deals fall through between heads of terms and completion. Searches for it mostly returned residential property fall-through statistics, which are a different market. I'm not going to quote a percentage, and I'd treat any collapse rate without a named study behind it with caution.</p>

      <p>The nearest UK evidence is a review by PKF Francis Clark of 61 due diligence projects in the 12 months to July 2025. It says almost a quarter found issues big enough to cause a price cut, a postponement, a restructured earn-out, or the buyer or funder not proceeding. That is one firm's caseload and it doesn't say how many deals ended. It does show the usual outcomes of a finding, and most leave the deal alive on different terms.</p>

      <p>A Grant Thornton survey of 185 US mid-market companies asked what gets in the way of completing deals. 52% said the quality or completeness of the target's financials, 46% valuation gaps and 42% the length or complexity of due diligence. It is an American sample of larger businesses, so I'd use it as direction only. All three barriers depend on information the seller produces.</p>

      <h2>After completion: what insurers' claims show</h2>

      <p>Warranty and indemnity (W&amp;I) insurance is bought by the buyer to cover breaches of the seller's warranties. The insurers publish claims studies, and they are the best published picture of what goes wrong after completion. They cover insured deals only, and a claim notification means a buyer has told the insurer about a possible breach, not that a payment has been made.</p>

      <p>In Aon's North American data, financial statements made up 38% of paid loss on policies since 2019, material contracts 21%, compliance with laws 15.1% and intellectual property 11%. (Aon's page shows 40% for financial statements in another place, so I'd read 38% as approximate.) In Aon's European data, tax was the most frequently notified breach, and financial statements carried 27% of loss. Marsh reports that financial statement warranties drove more than half of its paid losses in 2025, though I could only find that figure through a trade press article.</p>

      <p>Claims arrive late. In Europe 41% of claims were notified within 12 months of closing and 64% within 18 months. In North America 51% were notified more than a year after closing and 24% more than two years after. European tax claims took an average of 26 months. For a seller, that means exposure outlasts completion day by a long way.</p>

      <p>Claim numbers are rising. Aon counted 119 European notifications in 2025 against 70 in 2024, and Marsh reports UK notifications up 150% to 88. Smaller deals are present in the data: Aon's North American figures show deals under $100m were 34% of deals and 41% of claims.</p>

      <h2>Disputes over price mechanisms</h2>

      <p>A BRG survey of more than 200 lawyers, private equity professionals and corporate finance advisers found 81% saw dispute volumes rise in 2025. Asked for the top deal-term drivers of disputes, 46% named due diligence gaps, 37% price allocation, true-ups and completion accounts, and 35% earn-outs. These are advisers' views, not measured dispute rates, and I found no figure for how many earn-outs or completion accounts end in dispute.</p>

      <h2>What reaches court</h2>

      <p>Five reported English judgments since 2018 show how these disputes run. In Triumph Controls v Primus ([2019] EWHC 565 (TCC)), a buyer of three aerospace companies claimed up to US$63.5m for warranty breaches and the judge found it entitled to damages on its claim about financial projections, subject to a US$15m cap. In Decision Inc v Garbett ([2023] EWCA Civ 1284), sellers held liable for £1.31m at first instance won on appeal and obtained judgment for £787,000 on their counterclaim. In Lay v Independent Vetcare ([2026] EWCA Civ 1027), sellers claiming an earn-out of just over £1.5m saw the buyer's warranty counterclaim struck out on appeal. In Learning Curve v Lewis ([2025] EWHC 1889 (Comm)), the sellers were found liable for £5,211,625 for breach of warranty. In Atten Bidco v Assassa ([2025] EWHC 2347 (Comm)), a warranty claim succeeded for £2,000,000, £312,000 and £90,000 on three heads.</p>

      <h2>A checklist to prepare before heads of terms</h2>

      <p>These are general preparation points and they don't replace your solicitor and accountant.</p>

      <ol>
        <li><strong>Financial statements.</strong> Reconcile monthly management accounts to the statutory accounts, document the adjustments you propose to profit with evidence, and record accounting policies and any change to them.</li>
        <li><strong>Tax.</strong> Collect returns and HMRC correspondence, identify open enquiries, and list any position that relies on interpretation.</li>
        <li><strong>Material contracts.</strong> Keep a register showing term, notice, renewal and change of control clauses, with signed copies.</li>
        <li><strong>Employment and compliance.</strong> Gather contracts, right-to-work and working time records, licences and any current or recent claims.</li>
        <li><strong>Disclosure letter.</strong> Keep a running list of facts a buyer would want to know, and ask your solicitor how specific disclosures must be.</li>
        <li><strong>Completion accounts and locked box.</strong> Ask your accountant to explain in writing how the price and cash would move under each, and agree early how working capital and debt are defined.</li>
        <li><strong>Earn-out drafting.</strong> Agree a worked example with real figures before signing, and ask what control you will have over the business during the earn-out period.</li>
        <li><strong>Time limits and retentions.</strong> Ask what the time limits are, how much of the price is held back, and what is insured.</li>
      </ol>

      <p>If you would like to see how a buyer would rate your business, the free Exit Readiness Score takes about three minutes: <a href="/exit-readiness-score/">https://mastellagroup.com/exit-readiness-score/</a></p>

      <p><em>General information only, not legal, tax or accounting advice. Take specialist advice on your own sale.</em></p>

  `,
  author: 'Leo Meggitt',
  date: '14 December 2026',
  readTime: "5 min read",
  image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2070",
  category: 'Research',
};

export default article;
