// Practice-area pages. Text is copied from mc2b.com (Sept. 2026) unless a `draft` note says otherwise.
// `match` decides which lawyers appear on the page, based on the practice areas listed in their bios.

export type Section = { heading: string; body?: string[]; list?: string[]; terms?: { term: string; text: string }[]; after?: string[]; wideList?: boolean }; // `after` prints below the list; `wideList` keeps long bullets in one column
export type Practice = {
  slug: string;
  oldPaths: string[];
  title: string;
  metaTitle?: string; // full browser-tab / search-result title, used as is
  metaDescription?: string; // search-result description; defaults to the summary
  shortTitle?: string; // shorter label for the home-page tiles
  figure?: { src: string; alt: string; caption: string }; // optional image inside the page text
  summary: string;
  email?: string;
  contact?: string; // replaces the default “Talk to our team” sentence; emails and the phone number become links
  match: RegExp;
  intro: string[];
  listIntro?: string[];
  sections: Section[];
  outro?: string[];
  layout?: 'single';
  draft?: string; // shown only in preview mode
};

export const practices: Practice[] = [
  {
    slug: 'business-litigation',
    oldPaths: ['/business-litigation'],
    title: 'Business Litigation',
    metaTitle: 'Business Litigation Attorneys | Salt Lake City, Utah | MCBB',
    summary: 'Complex, high-stakes commercial disputes, handled by trial lawyers with a trial-oriented plan from day one.',
    email: 'businesslitigation@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Alan Bradshaw at abradshaw@mc2b.com, Chad Derum at cderum@mc2b.com, or Brett Gilmore at bgilmore@mc2b.com, or call 801.363.5678.',
    match: /business|commercial|class action|antitrust/i,
    intro: [
      'MCBB’s business litigators are trial lawyers with broad experience in all types of complex, high-stakes commercial litigation matters. We engage in focused, thoughtful analysis and planning at the outset of complex business cases and aggressively pursue or defend such litigation with a trial-oriented approach. We litigate the most complex cases efficiently and move them forward with focus, achieving better results for our clients in a more time- and cost-effective manner. Many of our partners have extensive backgrounds in high-profile, big-firm commercial litigation and are nationally recognized for their skill and accomplishments in this field.',
      'MCBB’s business litigators represent clients ranging from Fortune 500 companies to closely held companies, start-ups, and individuals. MCBB has represented clients regionally, nationally, and internationally. We have the knowledge, experience, and resources to successfully pursue or defend all types and sizes of complex business matters. Our litigators are licensed in numerous jurisdictions and admitted to practice in various state and federal courts, from the state and federal trial court level up to the highest appellate courts, including the United States Supreme Court.',
    ],
    sections: [
      { heading: 'Products liability and toxic torts', body: ['MCBB defends and advises manufacturers and distributors of consumer, medical, industrial, and other products in tort cases involving claims of loss, injury, or property damage.'] },
      { heading: 'Class actions', body: ['We have extensive experience in complex class-action litigation. Although we have served as class counsel, we more typically defend businesses, including manufacturers and distributors of all types of consumer and industrial products, banks, financial institutions, and technology companies, in class actions relating to alleged violations of securities and antitrust laws, false advertising, defective products, and unfair business practices.'] },
      { heading: 'Antitrust and trade', body: ['MCBB has successfully defended antitrust claims for clients in a variety of industries, including healthcare, construction, and broadcasting, and its lawyers have experience defending allegations related to trade restraints, price discrimination, monopolization, and price fixing.'] },
      { heading: 'Governance disputes', body: ['Our lawyers represent corporations and other organizations, boards, and individuals in various governance-related disputes, including in litigation and internal investigations related to both civil and criminal liability arising from breaches of fiduciary duty, ultra vires claims, violations of articles of incorporation and other governing documents, regulatory violations, and disputes over voting and decision-making authority.'] },
      { heading: 'Securities litigation', body: ['MCBB’s lawyers have guided clients through some of the most complex securities-based disputes, including cases involving alleged violations of federal and state securities laws, class action shareholder suits, shareholder derivative actions, SEC investigations, disclosure and accounting obligations, insider trading policies and practices, and other complex securities issues.'] },
      { heading: 'Commercial disputes', body: ['We have achieved excellent results litigating all types of contracts and claims under the Uniform Commercial Code, including sales of products, businesses, securities, technology, property, services, and other goods.'] },
      { heading: 'Regulatory compliance', body: ['We handle regulatory matters and have successfully represented clients in internal investigations, administrative proceedings, and litigation relating to compliance with requirements imposed by the FDA, FTC, SEC, EPA, FCC, and other governmental entities.'] },
      { heading: 'Appeals', body: ['Our attorneys are elite advocates and include some of the best appellate lawyers in the region. We have extensive experience [handling appeals](/practices/appellate/) related to numerous areas of the law and have successfully handled appeals before many state and regional appellate courts at both the state and federal level.'] },
      { heading: 'Business torts', body: ['We have successfully litigated complex cases arising from alleged improper conduct in business transactions, including fraud, negligent misrepresentation, interference with contractual or economic relations, unfair trade practices, and similar disputes.'] },
      { heading: 'Professional liability', body: ['MCBB’s litigators are experienced in defending accounting, legal, medical, and other professionals.'] },
      { heading: 'Environmental litigation', body: ['Our lawyers have handled many complex environmental disputes arising under both federal and state law, including matters relating to CERCLA, RCRA, NEPA, underground storage tanks, and clean air and water laws, as well as toxic tort litigation and disputes over insurance coverage for such claims.'] },
      { heading: 'Alternative dispute resolution', body: ['MCBB regularly represents clients in binding and non-binding arbitration, mediation, structured negotiation, and other forms of alternative dispute resolution relating to all types of business litigation. In addition, some of our partners are certified mediators and arbitrators and are regularly retained to handle complex disputes between parties to such proceedings.'] },
      { heading: 'Media, First Amendment, and advertising', body: ['We have successfully represented clients such as manufacturers, distributors, advertisers, and technology, news, and information providers in a variety of media- and advertising-related disputes, including claims related to false advertising, consumer protection, defamation, disparagement, invasion of privacy, copyright, and access disputes.'] },
    ],
  },
  {
    slug: 'constitutional-municipal-litigation',
    oldPaths: ['/government-defense'],
    title: 'Constitutional & Municipal Litigation',
    shortTitle: 'Constitutional Law',
    metaTitle: 'Constitutional & Municipal Litigation | Salt Lake City, Utah | MCBB',
    summary: 'Municipal litigation in state and federal court: civil rights, takings, land use, and public employment.',
    email: 'governmentdefense@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Matt Church at mchurch@mc2b.com or Kendra Brown at kbrown@mc2b.com, or call 801.363.5678.',
    match: /government|municipal/i,
    intro: [
      'MCBB litigates constitutional questions for Utah’s cities, counties, and special districts, and for the officers and employees who work for them. Most of these cases are municipal litigation. A resident, a developer, an employee, or someone who had an encounter with police sues a local government, and the outcome turns on the United States Constitution, the Utah Constitution, or the statutes that enforce them. The firm’s lawyers try these cases in state and federal court and argue them on appeal.',
    ],
    sections: [
      { heading: 'Civil rights and Section 1983', body: ['Claims under 42 U.S.C. § 1983 are the core of the practice. MCBB’s lawyers have litigated use of force, search and seizure, free speech and retaliation, discrimination, and takings claims. These cases often turn on qualified immunity, municipal liability, and the line between a constitutional violation and an ordinary tort.'] },
      { heading: 'Land use and takings', body: ['Land-use disputes put a municipality’s zoning decisions up against a property owner’s rights. MCBB represents municipalities against developers who challenge zoning laws and against residents who challenge land-use decisions. The firm also handles eminent domain and public-use takings for public projects.'] },
      { heading: 'Public employment', body: ['When the employer is a government, an employment dispute is often a constitutional one. A public employee’s claim can involve the United States and Utah Constitutions, Section 1983, Title IX, and the Governmental Immunity Act of Utah, none of which apply the same way to a private employer. MCBB’s lawyers handle these cases alongside the firm’s [labor and employment practice](/practices/labor-employment/).'] },
      { heading: 'Governmental immunity and other municipal litigation', body: ['Not every case against a city is a constitutional case. MCBB also defends local governments in personal injury, premises liability, contract, and water rights disputes, where the Governmental Immunity Act of Utah often decides the case before trial.'] },
    ],
  },
  {
    slug: 'labor-employment',
    oldPaths: ['/labor-employment'],
    title: 'Labor & Employment',
    metaTitle: 'Labor & Employment Attorneys | Salt Lake City, Utah | MCBB',
    summary: 'Litigation, agency proceedings, and day-to-day counsel for employers from ten-person start-ups to national companies.',
    email: 'laborandemployment@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Steve Bednar at sbednar@mc2b.com or Mitch Longson at mlongson@mc2b.com, or call 801.363.5678.',
    match: /labor|employment|erisa/i,
    intro: [
      'MCBB’s labor and employment practice is consistently recognized as one of the best and most respected in the State. Our attorneys are trusted by some of the region’s largest and most well-known employers. We provide legal representation and counsel to employers of every size and complexity, and from a diverse range of industries. Whether you are a local startup with ten employees or a national company with 10,000 employees, MCBB has the knowledge, experience and capability to successfully guide your company through any labor and employment law issue or dispute in an efficient and cost-effective manner.',
    ],
    sections: [
      { heading: 'Employment litigation and dispute resolution', body: ['MCBB’s attorneys are trial lawyers with a successful track record in jury trials, bench trials, and administrative hearings. Our litigation experience reaches all aspects of labor and employment-related litigation, including all categories of prohibited discrimination, sexual harassment, wage and hour issues, employee privacy, wrongful termination, employment-related tort claims, noncompetition agreements, [trade secrets](/practices/intellectual-property/), and misappropriation of proprietary information. MCBB also has extensive experience in defending class action employment claims. We have successfully represented companies in defending and prosecuting employment-related claims in state and federal courts in Utah and across the U.S. When courtroom litigation is not in our clients’ best interests, we are experienced in pursuing alternative dispute resolution strategies, including arbitration and mediation.'] },
      { heading: 'Administrative charges and proceedings (EEOC, USDOL, UALD, OSHA, etc.)', body: ['MCBB regularly represents employers in matters before state and federal administrative agencies such as the Utah Labor Commission and all of its divisions, the Equal Employment Opportunity Commission, and the U.S. Department of Labor. We have experience with the unique procedural and legal issues involved in agency charges and proceedings. MCBB has dealt with governmental agencies in a variety of matters, both simple and complex. Oftentimes, the first legal claim asserted by a current or former employee is in the form of an administrative charge. If your company has been served with an administrative charge, we can quickly and efficiently staff the matter with experienced attorneys and work to immediately implement a strategy for a successful and cost-effective resolution.'] },
      { heading: 'Non-compete, non-solicitation and confidentiality agreements, and trade secrets', body: ['We have substantial experience in business disputes and litigation involving non-compete, non-solicitation, and confidentiality or nondisclosure agreements. MCBB attorneys have successfully represented companies seeking to prosecute such claims against ex-employees and their new employers, as well as companies seeking to defend against such claims when they hire a new key employee. Our experience in this area includes prosecuting and defending claims seeking temporary restraining orders and preliminary injunctions. MCBB also assists companies in drafting employment agreements, and providing advice and consultation on how to strengthen and interpret existing employment agreements.'] },
      { heading: 'Handbooks, company policies, and compliance', body: ['MCBB works with employers of all sizes in drafting, implementing, reviewing and improving company policies, manuals, and handbooks. We also assist companies in conducting compliance audits to ensure that company policies meet the latest federal and state employment laws and regulations. Our services range from review of particular policies to creation of a comprehensive policy handbook or system that is tailored to the unique needs of your company and employees.'] },
      { heading: 'HR and management training', body: ['MCBB provides employment law counseling, training and consultation to some of the Intermountain region’s most noteworthy employers. Our firm has an extensive library of seminar training materials focused on delivering practical information to HR managers, in-house legal counsel and supervisors in dealing with employment-related issues. Training topics cover virtually every area of the employer/employee relationship and are practically designed to help HR personnel and in-house counsel understand the law and manage the most difficult and heavily-regulated areas of employment law. MCBB’s attorneys keep abreast of the latest developments in labor and employment law, and they are regularly called upon to present to HR managers and other attorneys on these legal developments.'] },
      { heading: 'Executive agreements and matters', body: ['MCBB advises companies, officers and directors in a wide range of executive matters, including employment agreements, compensation and benefits agreements, and termination agreements. We have experience in drafting, reviewing, negotiating and litigating all types of agreements with company executives.'] },
      { heading: 'Employee benefits and ERISA', body: ['MCBB assists employers in connection with employee-benefit compliance matters such as the FMLA, COBRA and [ERISA](/practices/erisa-litigation/). MCBB has an outstanding litigation record in defending employers in disputes related to such matters.'] },
      {
        heading: 'Consulting and counseling on all areas of federal and state employment law',
        body: ['In addition to the areas described above, MCBB’s labor and employment expertise and capabilities include:'],
        list: [
          'Collective bargaining agreements', 'Disability law compliance', 'Discrimination and civil rights claims (all forms and categories)',
          'Drug and alcohol testing / policies', 'Fair Labor Standards Act (FLSA)', 'Family and Medical Leave Act (FMLA)',
          'Genetic Information Nondiscrimination Act', 'Harassment and hostile work-environment claims', 'Labor-management relations / unions',
          'National Labor Relations Board representation', 'OSHA and workplace safety', 'Privacy, HIPAA and data security in the workplace',
          'Reductions-in-force', 'Retaliation claims', 'Unemployment claims and benefits', 'Wage-and-hour issues', 'Whistleblower claims',
          'Workers’ compensation', 'Wrongful termination / constructive discharge',
        ],
      },
      { heading: 'Non-traditional fee arrangements', body: ['MCBB clients may benefit from our flat-fee consultation arrangements, which allow unlimited access for consultations with MCBB attorneys regarding employment law issues for a reasonable fixed annual fee. This eliminates time-based billing.'] },
    ],
  },
  {
    slug: 'erisa-litigation',
    oldPaths: ['/erisa-litigation'],
    title: 'ERISA Litigation',
    metaTitle: 'Utah ERISA Defense Attorneys | Benefit Denial Litigation | MCBB',
    metaDescription: 'MCBB defends plans, administrators, and insurers in District of Utah ERISA benefit denial suits, including residential treatment and Parity Act claims.',
    summary: 'Defending plans, administrators, insurers, and fiduciaries in ERISA benefit denial suits in the District of Utah.',
    contact: 'To speak with a lawyer in this practice, contact Matt Church at mchurch@mc2b.com or call 801.303.0045.',
    match: /erisa/i,
    intro: [
      'The United States District Court for the District of Utah hears a large share of the nation’s ERISA litigation over denied residential treatment and behavioral health benefits. The reason is geographic. Utah has one of the largest concentrations of residential treatment centers, wilderness therapy programs, and adolescent behavioral health facilities in the country. Claims over treatment at those facilities are often filed here, wherever the plan, the employer, or the participant is located.',
      'MCBB defends the plan side of those cases. We represent plan sponsors, plan administrators, third-party administrators, insurers, and fiduciaries in benefit denial actions under 29 U.S.C. § 1132(a)(1)(B) and in related fiduciary and parity claims.',
    ],
    sections: [
      {
        heading: 'Medical necessity and the administrative record',
        body: [
          'Most benefit cases are decided on the administrative record. We defend medical necessity determinations and plan-defined level-of-care criteria, and we litigate the scope of the record and the standard of review, including discretionary clauses and the state statutes that void them. We also address the effect of external and independent medical review on later plan decisions.',
        ],
      },
      {
        heading: 'What a denial letter has to say',
        body: [
          'Tenth Circuit law puts the denial letter at the center of these cases. In *D.K. v. United Behavioral Health*, 67 F.4th 1224 (10th Cir. 2023), the court held that an administrator need not defer to a treating provider’s opinion but must address it, and that the explanation has to appear in the denial letters themselves. In *E.W. v. Health Net Life Insurance Co.*, 86 F.4th 1265 (10th Cir. 2023), the court distinguished *D.K.* and upheld a denial where the letters identified the criteria the administrator applied and explained that the patient did not meet them. We defend denials under both decisions.',
        ],
      },
      {
        heading: 'Parity Act claims',
        body: [
          'Many complaints pair a benefits claim with a claim under the Mental Health Parity and Addiction Equity Act. In *E.W.*, the Tenth Circuit applied a four-part test for pleading one. The plaintiff must plausibly allege that the plan is subject to the Act, identify a specific limit on mental health or substance use benefits, identify comparable medical or surgical care the plan covers, and plausibly allege a disparity between the two. We defend these claims at the pleading stage, in discovery, and on summary judgment.',
        ],
      },
      {
        heading: 'Other issues in these cases',
        list: [
          'Fiduciary status and delegation among sponsors, insurers, and administrators',
          'Exhaustion of plan and state regulatory remedies',
          'Successive plan years and the allocation of exposure among co-defendants',
          'Preemption, standing, and proper-party challenges',
        ],
      },
      {
        heading: 'Lead counsel or Utah counsel',
        body: [
          'Most of these cases involve a plan or employer outside Utah, and often national benefits counsel who handle the client’s ERISA work elsewhere. We work in both roles: as lead defense counsel, and as [Utah trial and local counsel](/practices/utah-local-counsel/) supporting an out-of-state firm. We know the District of Utah, the judges who hear these cases, and the plaintiffs’ lawyers who file them.',
          'To talk about an ERISA matter, contact Matt Church at [mchurch@mc2b.com](mailto:mchurch@mc2b.com) or 801.303.0045.',
        ],
      },
    ],
  },
  {
    slug: 'insurance-coverage',
    oldPaths: ['/insurance-coverage'],
    title: 'Insurance Coverage',
    metaTitle: 'Utah Insurance Coverage Attorneys for Policyholders | MCBB',
    metaDescription: 'MCBB represents Utah policyholders, not insurers, in denied claims, defense-cost disputes, late-notice fights, and insurance bad faith cases.',
    summary: 'Representing policyholders, not insurers, to recover the defense and indemnity their policies promise.',
    email: 'insurancecoverage@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Alan Bradshaw at abradshaw@mc2b.com or call 801.363.5678.',
    match: /insurance coverage/i,
    intro: [
      'MCBB represents policyholders. Many firms that handle insurance coverage work for insurance companies. In coverage disputes, we work for the insureds: large corporations, small businesses, and individuals. We have turned flat denials into substantial recoveries, and we have helped clients obtain tens of millions of dollars in defense costs from insurers that were reluctant to pay them.',
    ],
    sections: [
      {
        heading: 'Getting the insurer to defend',
        body: [
          'For many businesses, the most valuable part of a liability policy is the insurer’s promise to pay for a defense. When a client is sued, we compare the complaint with every policy that might apply, give notice, and press the insurer to pay defense costs from the start. If the insurer defends under a reservation of rights, we explain what that means and protect the client’s position on coverage while the lawsuit goes on.',
        ],
      },
      {
        heading: 'Denied claims and late notice',
        body: [
          'A denial letter is the insurer’s position, and it can be wrong. Late notice is a good example. Under Utah law, late notice generally does not bar coverage unless the insurer shows it was prejudiced by the delay, although some claims-made policies are treated differently. In October 2026, the Tenth Circuit applied that rule and reversed a summary judgment against our client Geneva Rock Products on two employment claims. The case went back to the district court to decide prejudice. ([Read more in News.](/news/geneva-rock-tenth-circuit-insurance-coverage/))',
        ],
      },
      {
        heading: 'Bad faith',
        body: [
          'We have prosecuted claims against insurers for the improper handling of claims, both first-party claims (the policyholder’s own loss) and third-party claims (a lawsuit against the policyholder).',
        ],
      },
      {
        heading: 'Policies we work with',
        list: [
          'Commercial general liability (CGL)',
          'Directors and officers liability (D&O)',
          'Professional errors and omissions (E&O)',
          'First-party property',
          'Automobile, umbrella, and excess',
        ],
        after: [
          'We have obtained coverage for bodily injury, property damage, director and professional errors, environmental liability, and [construction defect](/practices/real-estate-construction/#construction-defects) claims.',
          'Employer health and disability plans usually follow different rules under federal law, and in those cases we defend the plan side. See [ERISA Litigation](/practices/erisa-litigation/).',
        ],
      },
      {
        heading: 'If you have a claim',
        body: [
          'Give notice in writing to every insurer whose policy might apply, including excess carriers, as soon as you learn of a claim or a loss. Keep the denial or reservation-of-rights letter and the complete policy, with all endorsements. Before you settle or pay anything, check whether the policy requires the insurer’s consent. Then call us. These steps are easier to get right early.',
        ],
      },
    ],
  },
  {
    slug: 'intellectual-property',
    oldPaths: ['/property'],
    title: 'Intellectual Property & Technology',
    metaTitle: 'Intellectual Property Attorneys | Salt Lake City, Utah | MCBB',
    figure: {
      src: '/images/patent-1424428.jpg',
      alt: 'Patent drawing of a V-type engine from U.S. Patent No. 1,424,428',
      caption: 'J. G. Vincent, Hydrocarbon Motor, U.S. Patent No. 1,424,428 (1922), Sheet 4.',
    },
    summary: 'Patent, trademark, copyright, and trade-secret litigation, from the trial court to the Federal Circuit.',
    email: 'IPandtechnology@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Trevor Lee at tlee@mc2b.com or Chad Derum at cderum@mc2b.com, or call 801.363.5678.',
    match: /intellectual/i,
    intro: [
      'MCBB’s trial lawyers have extensive experience litigating the most complex types of intellectual property disputes, including in the areas of patent, copyright, and trademark infringement, trade secret and information misappropriation, unfair competition, manufacturing, distribution, and licensing disputes, cybersquatting and other Internet-related disputes, breaches of non-disclosure agreements, and other matters involving intellectual property rights. We have helped clients protect their intellectual property rights through litigation, and we have defended clients accused of infringing others’ intellectual property rights.',
      'Our intellectual property clients have ranged from large, international, publicly traded companies to technology start-up companies and individuals, and we have litigated cutting-edge technology disputes in numerous industries. Our intellectual property litigators have the legal and technical skill to understand the most complex technologies, develop and implement an effective and efficient litigation strategy, and present complex intellectual property matters to judges and juries in a manner that is understandable, thematic, and compelling. We have successfully litigated complex intellectual property disputes at all levels of state and federal courts, including the United States Court of Appeals for the Federal Circuit.',
    ],
    sections: [
      { heading: 'Patent litigation', body: ['MCBB’s litigators have successfully pursued and defended claims arising from allegations of patent infringement in federal trial and appellate courts, including in the United States Court of Appeals for the Federal Circuit. We have achieved favorable results for clients in numerous technology-based industries, including software and computers, medical products and devices, biotechnology, pharmaceutical, consumer products, and others.'] },
      { heading: 'Trademark litigation', body: ['We have significant experience litigating trademark infringement matters and have both assisted clients whose names, brands, and logos have been misused or misappropriated and defended clients accused of infringing others’ protected marks.'] },
      { heading: 'Copyright litigation', body: ['Our litigators have represented clients in disputes involving copyrighted material in some of the most cutting-edge and complex industries, and have both assisted clients in protecting their rights under the copyright laws and defended claims of copyright infringement.'] },
      { heading: 'Trade secrets and information misappropriation', body: ['Our trial lawyers have extensive experience pursuing and defending claims related to the misappropriation of trade secrets and other forms of protected, sensitive information, and have been involved in some of the most high-profile cases that have advanced this rapidly developing area of the law. We most commonly represent companies focused on protecting their trade secrets and other sensitive information or that are defending against allegations of misappropriation, but we have also represented individuals in these same kinds of disputes.'] },
      { heading: 'Unfair competition', body: ['We have significant experience litigating matters involving allegedly unfair competitive practices, whether arising under contract or under state or federal statutes such as the Lanham Act and similar state statutes. We have successfully litigated both individual claims and class actions involving such allegations.'] },
      { heading: 'Contract-based intellectual property disputes', body: ['MCBB’s lawyers regularly represent both companies and individuals in disputes arising from alleged breaches of contractual obligations regarding intellectual property and other protected information, including obligations related to confidentiality, non-disclosure, [non-competition, non-solicitation](/practices/labor-employment/), non-disparagement, and other contractual obligations.'] },
    ],
  },
  {
    slug: 'real-estate-construction',
    oldPaths: ['/real-estate-construction'],
    title: 'Real Estate & Construction',
    metaTitle: 'Construction & Real Estate Attorneys | Salt Lake City, Utah | MCBB',
    metaDescription: 'Construction, lien, bond, title, lease, and land-use disputes in Salt Lake City, Park City, and across Utah, for owners, builders, contractors, and lenders.',
    summary: 'Construction, lien, bond, title, lease, and land-use disputes for owners, developers, builders, contractors, and lenders in Salt Lake City, Park City, and across Utah.',
    email: 'realestateandconstruction@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Trevor Lee at tlee@mc2b.com or call 801.363.5678.',
    match: /construction|real estate/i,
    intro: [
      'MCBB represents owners, developers, general contractors, subcontractors, design professionals, and lenders in construction and real estate disputes in Salt Lake City, Park City, and throughout Utah. Our lawyers are trial lawyers. We prepare these cases for a judge, jury, or arbitrator from the first demand letter, and we handle the appeal if there is one.',
    ],
    sections: [
      {
        heading: 'Construction contract disputes',
        body: [
          'Most construction cases start with money or time: an unpaid pay application, a disputed change order, a delay nobody will own, a termination. We represent parties at every level of a project, public and private, in claims for nonpayment, delay, defective work, wrongful termination, and breach of contract. We also review contracts and advise clients during a project, when a problem is still cheap to fix.',
        ],
      },
      {
        heading: 'Construction liens',
        body: [
          'A Utah construction lien can be lost by missing one date. A claimant generally must file a preliminary notice with the State Construction Registry within 20 days after starting work. (A late notice protects only later work.) A notice of construction lien must generally be recorded within 180 days after final completion of the original contract, or within 90 days after a notice of completion is filed, if that is earlier. A lawsuit to enforce the lien must generally be filed within 180 days after the lien notice. If it isn’t, the lien is void.',
          'We file and enforce liens for contractors and suppliers, and we challenge defective or overstated liens for owners and lenders.',
        ],
      },
      {
        heading: 'Bond claims',
        body: [
          'Construction liens are not available on government projects. A subcontractor or supplier who hasn’t been paid usually looks to the payment bond instead, and a suit on a public payment bond must generally be filed within one year after the claimant last furnished labor or materials. We handle payment and performance bond claims on public and private projects.',
        ],
      },
      {
        heading: 'Construction defects',
        body: [
          'Defect cases turn on experts, contract terms, and time limits. In Utah, a contract or warranty claim over an improvement to real property must generally be filed within six years after completion, unless the contract sets a different period. Other claims generally must be filed within two years after the problem was or should have been discovered, with an outside limit that is usually nine years. We represent owners with defect claims and the contractors and design professionals defending them. When insurance may cover the loss, we work with the firm’s [insurance coverage lawyers](/practices/insurance-coverage/).',
        ],
      },
      {
        heading: 'Real estate and title disputes',
        body: [
          'We have litigated boundary by acquiescence, adverse possession, quiet title, and partition claims, along with disputes over encumbrances, foreclosures, and purchase contracts. We also handle commercial leases, from negotiation through litigation.',
        ],
      },
      {
        heading: 'Land use and zoning',
        body: [
          'We advise and represent clients in takings, planning, and zoning disputes and other real estate claims involving local, state, or federal authorities.',
        ],
      },
      {
        heading: 'When a project ends up in bankruptcy',
        body: [
          'An owner’s or contractor’s bankruptcy changes the rules for liens, payments, and pending lawsuits. Our [bankruptcy lawyers](/practices/bankruptcy-restructuring/) handle construction and lien disputes in the bankruptcy court, so a client can keep the same team.',
        ],
      },
      {
        heading: 'Attorney fees on appeal',
        body: [
          'In *Maxwell Masonry v. North Ridge Construction*, 2022 UT App 109, Trevor Lee represented the general contractor before he joined MCBB. The Utah Court of Appeals reversed a ruling that neither side had prevailed, held that the general contractor was the prevailing party, and awarded its attorney fees at trial and on appeal.',
        ],
      },
    ],
  },
  {
    slug: 'bankruptcy-restructuring',
    oldPaths: [],
    title: 'Bankruptcy',
    metaTitle: 'Bankruptcy Litigation Attorneys | Salt Lake City, Utah | MCBB',
    summary: 'Litigation in bankruptcy court for debtors, creditors, trustees, and other parties in interest.',
    contact: 'To speak with a lawyer in this practice, contact Trevor Lee at tlee@mc2b.com or Brett Gilmore at bgilmore@mc2b.com, or call 801.363.5678.',
    match: /bankruptcy/i,
    intro: [
      'MCBB litigates in bankruptcy court. We represent trustees, creditors, debtors, and other parties in interest in contested matters, adversary proceedings, and appeals in the United States Bankruptcy Court for the District of Utah, the United States District Court for the District of Utah, the Tenth Circuit Bankruptcy Appellate Panel, and the Tenth Circuit.',
      'Bankruptcy disputes move fast and turn on the record. Our bankruptcy lawyers are trial lawyers, and we prepare contested matters and adversary proceedings the way we prepare any case: for an evidentiary hearing or trial.',
    ],
    sections: [
      {
        heading: 'Who we represent',
        terms: [
          { term: 'Trustees', text: 'Chapter 7 and Chapter 11 trustees investigating and pursuing estate claims, including avoidance actions and claims against insiders and transferees.' },
          { term: 'Creditors', text: 'Lenders, landlords, contractors, and other creditors in claims disputes, stay relief, plan objections, and dischargeability actions.' },
          { term: 'Debtors and owners', text: 'Businesses and their owners in contested matters and adversary proceedings, and in the state-court disputes that often come before or after a filing.' },
          { term: 'Defendants', text: 'Parties sued for preferences, fraudulent transfers, or other estate claims.' },
        ],
      },
      {
        heading: 'Areas of focus',
        list: [
          'Counsel to bankruptcy trustees',
          'Adversary proceedings, including preference and fraudulent-transfer actions',
          'Chapter 11 disputes',
          'Claims objections and priority disputes',
          'Relief from stay',
          'Dischargeability litigation',
          'Construction and lien disputes in bankruptcy',
          'Bankruptcy appeals',
        ],
      },
      {
        heading: 'Where bankruptcy meets our other practices',
        body: [
          'Many bankruptcy disputes are business, construction, or real estate disputes at heart. Our bankruptcy lawyers work alongside the firm’s commercial, construction, and appellate lawyers, so a client can keep the same team in state court, in bankruptcy court, and on appeal.',
        ],
      },
      {
        heading: 'Appeals',
        body: [
          'We handle appeals from the bankruptcy court to the District of Utah, the Tenth Circuit Bankruptcy Appellate Panel, and the Tenth Circuit, and we often step in as appellate counsel for lawyers who tried the case below.',
        ],
      },
    ],
    layout: 'single',
  },
  {
    slug: 'appellate',
    oldPaths: ['/apellate-law', '/appellate-law'],
    title: 'Appellate',
    metaTitle: 'Utah Appellate Attorneys | Tenth Circuit & Utah Appeals | MCBB',
    metaDescription: 'Appeals in the Utah Supreme Court, the Utah Court of Appeals, and the Tenth Circuit, including cases tried by other counsel.',
    summary: 'Appeals in the Tenth Circuit, other federal courts of appeals, and the Utah appellate courts, including cases tried by other counsel.',
    email: 'appeals@mc2b.com',
    contact: 'To speak with a lawyer in this practice, contact Matt Church at mchurch@mc2b.com, Trevor Lee at tlee@mc2b.com, or Kendra Brown at kbrown@mc2b.com, or call 801.363.5678.',
    match: /appell|appeals/i,
    intro: [
      'MCBB’s appellate lawyers appear regularly before the Utah Supreme Court, the Utah Court of Appeals, and the Tenth Circuit, and have handled appeals in other federal circuits. Our clients range from publicly traded companies to technology startups to individuals. We take appeals in cases we tried and in cases tried by other counsel.',
      'Several of our lawyers clerked for appellate judges before joining the firm, including at the Utah Supreme Court, the Utah Court of Appeals, and the Ninth Circuit.',
    ],
    sections: [
      {
        heading: 'Utah state appeals',
        body: [
          'In most Utah civil cases, a notice of appeal is due within 30 days after the judgment is entered. Some cases have shorter deadlines, and certain post-judgment motions extend the time. A party who wants review of an order before the case is over must generally ask permission within 21 days after the order is entered. We handle appeals as of right, petitions for interlocutory review, petitions for certiorari, and administrative appeals.',
        ],
      },
      {
        heading: 'Federal appeals',
        body: [
          'In a federal civil case, a notice of appeal is generally due within 30 days after judgment, or 60 days when the United States is a party. We appear in the Tenth Circuit and other federal courts of appeals, including appeals from the [bankruptcy court](/practices/bankruptcy-restructuring/) and [patent and other intellectual property](/practices/intellectual-property/) cases in the Federal Circuit.',
        ],
      },
      {
        heading: 'Taking over from trial counsel',
        body: [
          'A new set of eyes helps on appeal. We review the record, tell the client candidly which issues are worth raising, and work with trial counsel, who knows the case best. We can also be involved before judgment to help preserve issues, prepare jury instructions, and brief post-trial motions.',
        ],
      },
      {
        heading: 'Defending a judgment',
        body: [
          'Winning at trial is only useful if the judgment holds. We represent parties defending judgments on appeal, including the $37 million verdict we won against Medtronic for the inventor of a spine-surgery device.',
        ],
      },
      {
        heading: 'Selected appeals',
        body: [
          'Some of these were handled before the lawyer joined MCBB.',
        ],
        list: [
          '*Geneva Rock Products, Inc. v. QBE Insurance Corp.* (10th Cir. 2026) (unpublished): reversed summary judgment for an insurer that had denied coverage because of late notice.',
          '*State v. Blackwing*, 2025 UT 60: affirmed the exclusion of a prior conviction under rule 403.',
          '*Kane County v. United States* (10th Cir. 2024) (published): reversed the denial of conservation groups’ motion to intervene on the scope of road claims.',
          '*Perez v. Barrick Goldstrike Mines, Inc.* (9th Cir. 2024) (published): affirmed a defense jury verdict for the employer in a family-leave case.',
          '*Maxwell Masonry v. North Ridge Construction*, 2022 UT App 109: reversed and awarded the general contractor its attorney fees at trial and on appeal.',
        ],
        wideList: true,
      },
    ],
  },
  {
    slug: 'utah-local-counsel',
    oldPaths: ['/utah-local-counsel'],
    title: 'Utah Local Counsel',
    metaTitle: 'Utah Local Counsel | District of Utah Pro Hac Vice Sponsor | MCBB',
    metaDescription: 'Utah local counsel for out-of-state firms in the District of Utah and Utah state courts: pro hac vice sponsorship, filing support, and trial work.',
    summary: 'Local counsel and pro hac vice sponsorship for out-of-state firms in the District of Utah and the Utah state courts.',
    contact: 'To discuss a local counsel engagement, contact Matt Church at mchurch@mc2b.com, Trevor Lee at tlee@mc2b.com, or Mitch Longson at mlongson@mc2b.com.',
    match: /local counsel/i,
    intro: [
      'MCBB serves as local counsel for firms outside Utah with cases in the United States District Court for the District of Utah and in the Utah state courts. We sponsor out-of-state lawyers for pro hac vice admission in both court systems and appear as counsel of record.',
      'Our lawyers are trial lawyers who practice in these courts every day. Lead counsel gets a Utah partner who knows the judges and the local practice, not just a signature block.',
    ],
    sections: [
      {
        heading: 'How we work with lead counsel',
        body: [
          'Local counsel arrangements vary, and we do not impose a single model.',
        ],
        terms: [
          { term: 'Sponsorship and filing support', text: 'Pro hac vice sponsorship, appearance of record, electronic filing, service, and compliance with local rules and standing orders. Lead counsel runs the case.' },
          { term: 'Working local counsel', text: 'Everything above, plus hearings, local motion practice, discovery disputes, and depositions in Utah, and a read on how a particular judge is likely to receive an argument.' },
          { term: 'Full co-counsel', text: 'Shared responsibility for strategy, briefing, expert work, and trial, divided by agreement.' },
        ],
      },
      { heading: 'Pro hac vice admission in Utah', body: ['We sponsor out-of-state lawyers for pro hac vice admission in the District of Utah and in the Utah state courts. We prepare and file the application, tell you what each court requires of you and of us, and stay on as counsel of record for the life of the case.'] },
      { heading: 'Matters we handle', body: ['We do not limit local counsel work by practice area. It comes up most often in commercial and business litigation, including contract, partnership, non-compete, trade secret, intellectual property, and construction disputes. We also serve as local counsel in ERISA and employee benefits litigation, insurance coverage and bad faith, employment matters, bankruptcy proceedings, and personal injury defense.'] },
      { heading: 'Why Utah experience matters', body: ['Practice in Utah turns on familiarity that does not travel. Judges in the District of Utah keep their own standing orders and expectations on briefing, discovery conferences, and motion practice. The Utah state courts run on their own scheduling and disclosure rules, and Utah’s expert disclosure rules differ from the federal rules in ways that have caught out-of-state counsel who assumed otherwise. Local counsel who already know these things save lead counsel the cost of learning them mid-case.'] },
      { heading: 'Starting an engagement', body: ['Send us the case caption, the court, and your next deadline. We will check conflicts and reply within one business day.'] },
    ],
  },
];
