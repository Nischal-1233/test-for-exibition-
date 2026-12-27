import { Difficulty, QuizQuestion } from '../types/quiz';
import {
  ELEMENTS,
  IMPORTANT_DAYS,
  INVENTIONS,
  MOUNTAINS,
  NEPAL_DISTRICTS,
  ORGANIZATIONS,
  SI_UNITS,
  TECH_ACRONYMS,
  WORLD_COUNTRIES,
  getGkQuestionBank,
} from './gkDatabase';

// ---------- Deterministic helpers ----------
function hashSeed(input: number): number {
  let x = (input * 2654435761) >>> 0;
  x ^= x >>> 16;
  return x >>> 0;
}

function makeNumericOptions(correct: number, seed: number, suffix = ''): string[] {
  const spread = Math.max(1, Math.round(Math.abs(correct) * 0.16));
  const offsets = [
    -(spread + (seed % 3)),
    spread + ((seed + 1) % 3),
    Math.max(2, Math.round(spread * 1.9)) * (seed % 2 === 0 ? 1 : -1),
    -(spread * 2 + 1),
    spread * 2 + 2,
  ];
  const values = new Set<string>([`${correct}${suffix}`]);
  for (const off of offsets) {
    if (values.size >= 4) break;
    const candidate = correct + off;
    if (candidate !== correct && (correct < 0 || candidate >= 0)) {
      values.add(`${candidate}${suffix}`);
    }
  }
  let bump = 1;
  while (values.size < 4) {
    values.add(`${correct + bump}${suffix}`);
    bump += 1;
  }
  const arr = Array.from(values);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = hashSeed(seed + i * 19) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickFromPool(pool: string[], correct: string, seed: number): string[] {
  const unique = Array.from(new Set(pool.filter((p) => p !== correct)));
  const chosen: string[] = [];
  let idx = hashSeed(seed) % unique.length;
  let guard = 0;
  while (chosen.length < 3 && guard < unique.length * 2) {
    const val = unique[idx % unique.length];
    if (!chosen.includes(val)) chosen.push(val);
    idx = (idx + 5 + (seed % 7)) % unique.length;
    guard += 1;
  }
  const opts = [correct, ...chosen].slice(0, 4);
  for (let i = opts.length - 1; i > 0; i--) {
    const j = hashSeed(seed + i * 29) % (i + 1);
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}

function makeDiff(i: number): Difficulty {
  const mod = i % 3;
  return mod === 0 ? 'Easy' : mod === 1 ? 'Medium' : 'Hard';
}

function createCollector(target = 105) {
  const list: QuizQuestion[] = [];
  const seen = new Set<string>();
  return {
    add(q: QuizQuestion) {
      if (list.length >= target) return false;
      const key = q.question.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      list.push(q);
      return true;
    },
    get full() {
      return list.length >= target;
    },
    items: list,
  };
}

// ---------- Rich Curated Subject Tables ----------
const ENG_SYNONYMS: [string, string][] = [
  ['Brave', 'Courageous'], ['Happy', 'Joyful'], ['Big', 'Enormous'], ['Small', 'Tiny'],
  ['Fast', 'Rapid'], ['Slow', 'Sluggish'], ['Smart', 'Intelligent'], ['Begin', 'Commence'],
  ['End', 'Conclude'], ['Help', 'Assist'], ['Silent', 'Quiet'], ['Angry', 'Furious'],
  ['Rich', 'Wealthy'], ['Poor', 'Needy'], ['Bright', 'Luminous'], ['Dark', 'Dim'],
  ['Clean', 'Spotless'], ['Difficult', 'Challenging'], ['Easy', 'Simple'], ['Famous', 'Renowned'],
  ['Friendly', 'Amiable'], ['Generous', 'Charitable'], ['Honest', 'Truthful'], ['Important', 'Crucial'],
  ['Kind', 'Compassionate'], ['Lazy', 'Idle'], ['Modern', 'Contemporary'], ['Ancient', 'Old'],
  ['Polite', 'Courteous'], ['Strong', 'Powerful'], ['Weak', 'Feeble'], ['True', 'Genuine'],
  ['Wrong', 'Incorrect'], ['Dangerous', 'Hazardous'], ['Peaceful', 'Calm'],
];

const ENG_ANTONYMS: [string, string][] = [
  ['Hot', 'Cold'], ['Light', 'Heavy'], ['Victory', 'Defeat'], ['Accept', 'Reject'],
  ['Expand', 'Contract'], ['Include', 'Exclude'], ['Increase', 'Decrease'], ['Permanent', 'Temporary'],
  ['Artificial', 'Natural'], ['Optimist', 'Pessimist'], ['Transparent', 'Opaque'], ['Voluntary', 'Compulsory'],
  ['Bitter', 'Sweet'], ['Empty', 'Full'], ['Create', 'Destroy'], ['Brave', 'Cowardly'],
  ['Public', 'Private'], ['Major', 'Minor'], ['Vertical', 'Horizontal'], ['Rigid', 'Flexible'],
  ['Maximum', 'Minimum'], ['Import', 'Export'], ['Debit', 'Credit'], ['Safe', 'Risky'],
  ['Rural', 'Urban'], ['Strict', 'Lenient'], ['Early', 'Late'], ['Remember', 'Forget'],
  ['Sharp', 'Blunt'], ['Smooth', 'Rough'], ['Entrance', 'Exit'], ['Friend', 'Enemy'],
];

const ENG_PLURALS: [string, string][] = [
  ['child', 'children'], ['mouse', 'mice'], ['tooth', 'teeth'], ['foot', 'feet'],
  ['goose', 'geese'], ['woman', 'women'], ['person', 'people'], ['leaf', 'leaves'],
  ['wolf', 'wolves'], ['knife', 'knives'], ['half', 'halves'], ['shelf', 'shelves'],
  ['tomato', 'tomatoes'], ['potato', 'potatoes'], ['hero', 'heroes'], ['city', 'cities'],
  ['baby', 'babies'], ['story', 'stories'], ['country', 'countries'], ['cactus', 'cacti'],
  ['fungus', 'fungi'], ['criterion', 'criteria'], ['phenomenon', 'phenomena'], ['sheep', 'sheep'],
  ['deer', 'deer'], ['ox', 'oxen'], ['bus', 'buses'], ['box', 'boxes'],
];

const ENG_VERBS: [string, string, string][] = [
  ['go', 'went', 'gone'], ['eat', 'ate', 'eaten'], ['write', 'wrote', 'written'],
  ['speak', 'spoke', 'spoken'], ['take', 'took', 'taken'], ['give', 'gave', 'given'],
  ['see', 'saw', 'seen'], ['buy', 'bought', 'bought'], ['bring', 'brought', 'brought'],
  ['teach', 'taught', 'taught'], ['catch', 'caught', 'caught'], ['think', 'thought', 'thought'],
  ['drink', 'drank', 'drunk'], ['sing', 'sang', 'sung'], ['swim', 'swam', 'swum'],
  ['run', 'ran', 'run'], ['begin', 'began', 'begun'], ['break', 'broke', 'broken'],
  ['choose', 'chose', 'chosen'], ['draw', 'drew', 'drawn'], ['fly', 'flew', 'flown'],
  ['forget', 'forgot', 'forgotten'], ['hide', 'hid', 'hidden'], ['know', 'knew', 'known'],
  ['ride', 'rode', 'ridden'], ['shake', 'shook', 'shaken'], ['steal', 'stole', 'stolen'],
  ['throw', 'threw', 'thrown'], ['wear', 'wore', 'worn'], ['build', 'built', 'built'],
];

const NEPALI_ANTONYMS: [string, string][] = [
  ['महान', 'तुच्छ'], ['असल', 'खराब'], ['दिन', 'रात'], ['सत्य', 'असत्य'],
  ['ज्ञान', 'अज्ञान'], ['सुख', 'दुःख'], ['प्रेम', 'घृणा'], ['धनी', 'गरिब'],
  ['आदर', 'अनादर'], ['आशा', 'निराशा'], ['नयाँ', 'पुरानो'], ['उज्यालो', 'अँध्यारो'],
  ['मित्र', 'शत्रु'], ['एकता', 'अनेकता'], ['सफल', 'असफल'], ['आदि', 'अन्त'],
  ['आकाश', 'पाताल'], ['लाभ', 'हानि'], ['जीवन', 'मृत्यु'], ['शान्ति', 'अशान्ति'],
  ['नजिक', 'टाढा'], ['कठोर', 'कोमल'], ['चिसो', 'तातो'], ['बलियो', 'कमजोर'],
  ['स्वच्छ', 'फोहोर'], ['सजिलो', 'गाह्रो'], ['सजीव', 'निर्जीव'], ['विशाल', 'सूक्ष्म'],
  ['सकारात्मक', 'नकारात्मक'], ['स्वतन्त्र', 'परतन्त्र'], ['प्रशंसा', 'निन्दा'], ['न्याय', 'अन्याय'],
  ['बृद्धि', 'ह्रास'], ['प्रवेश', 'निकास'], ['अमृत', 'विष'], ['पुण्य', 'पाप'],
];

const NEPALI_SYNONYMS: [string, string][] = [
  ['सूर्य', 'रवि'], ['चन्द्रमा', 'शशि'], ['पानी', 'जल'], ['आगो', 'अग्नि'],
  ['पृथ्वी', 'धर्ती'], ['हावा', 'पवन'], ['घर', 'गृह'], ['फूल', 'पुष्प'],
  ['आँखा', 'नेत्र'], ['हात', 'हस्त'], ['आमा', 'माता'], ['बुबा', 'पिता'],
  ['विद्या', 'ज्ञान'], ['पर्वत', 'हिमाल'], ['नदी', 'सरिता'], ['जङ्गल', 'वन'],
  ['आकाश', 'गगन'], ['रात्रि', 'निशा'], ['मित्र', 'सखा'], ['राजा', 'नृप'],
  ['समुद्र', 'सागर'], ['बादल', 'मेघ'], ['तारा', 'नक्षत्र'], ['कमल', 'पङ्कज'],
  ['विद्यालय', 'पाठशाला'], ['पुस्तक', 'किताब'], ['संसार', 'विश्व'], ['बालक', 'शिशु'],
];

const NEPALI_GRAMMAR: [string, string, string][] = [
  ['"राम", "नेपाल", "पुस्तक" कुन शब्दवर्गमा पर्छन्?', 'नाम', 'कुनै व्यक्ति, स्थान वा वस्तुको नाम बुझाउने शब्द नाम हो।'],
  ['"म", "तिमी", "ऊ", "हामी" कुन शब्दवर्ग हुन्?', 'सर्वनाम', 'नामको सट्टामा प्रयोग हुने शब्दलाई सर्वनाम भनिन्छ।'],
  ['"राम्रो", "अग्लो", "रातो", "पाँच" कुन शब्दवर्ग हुन्?', 'विशेषण', 'नाम वा सर्वनामको गुण, दोष, संख्या बुझाउने शब्द विशेषण हो।'],
  ['"पढ्छ", "लेख्यो", "खानेछ" कुन शब्दवर्ग हुन्?', 'क्रियापद', 'वाक्य पूरा गर्ने काम वा अवस्था जनाउने शब्द क्रियापद हो।'],
  ['"आज", "भोलि", "छिटो", "त्यहाँ" कुन शब्दवर्ग हुन्?', 'क्रियाविशेषण', 'क्रियाको विशेषता (समय, स्थान, रीति) बुझाउने शब्द क्रियाविशेषण हो।'],
  ['नेपाली भाषाको मुख्य लिपि कुन हो?', 'देवनागरी', 'नेपाली भाषा देवनागरी लिपिमा बायाँबाट दायाँ लेखिन्छ।'],
  ['मानक नेपाली वर्णमालामा कति स्वर वर्ण छन्?', '११', 'अ देखि औ सम्म ११ ओटा स्वर वर्ण मानिन्छन्।'],
  ['"रामले किताब पढ्यो।" वाक्यमा कुन काल प्रयोग भएको छ?', 'भूतकाल', 'काम बितिसकेको समय जनाएकाले यो भूतकाल हो।'],
  ['"सीता भोलि पोखरा जानेछिन्।" कुन काल हो?', 'भविष्यत् काल', 'आगामी समयमा हुने काम जनाउने क्रिया भविष्यत् काल हो।'],
  ['"हामी स्कूल जान्छौं।" कुन काल हो?', 'वर्तमान काल', 'अहिले चलिरहेको वा सामान्यतया हुने काम वर्तमान काल हो।'],
  ['"मुना मदन" खण्डकाव्यका लेखक को हुन्?', 'लक्ष्मीप्रसाद देवकोटा', 'महाकवि लक्ष्मीप्रसाद देवकोटाले मुना मदन वि.सं. १९९२ मा लेखेका हुन्।'],
  ['"आदिकवि" भनेर कसलाई चिनिन्छ?', 'भानुभक्त आचार्य', 'रामायणलाई नेपाली भाषामा अनुवाद गरेका कारण भानुभक्त आदिकवि कहलाउँछन्।'],
  ['"कवि शिरोमणि" कसको उपाधि हो?', 'लेखनाथ पौड्याल', 'शास्त्रीय नेपाली कवितामा योगदानका लागि लेखनाथलाई कवि शिरोमणि भनिन्छ।'],
  ['"शिरीषको फूल" उपन्यासकी लेखक को हुन्?', 'पारिजात', 'पारिजातको यो कृतिले वि.सं. २०२२ मा मदन पुरस्कार पाएको थियो।'],
  ['"गौरी" शोककाव्य कसले लेखेका हुन्?', 'माधवप्रसाद घिमिरे', 'राष्ट्रकवि माधवप्रसाद घिमिरेको प्रसिद्ध कृति गौरी हो।'],
  ['नेपालको राष्ट्रिय फूल कुन हो?', 'लालीगुराँस', 'लालीगुराँस पहाडी भेगमा फुल्ने नेपालको राष्ट्रिय फूल हो।'],
  ['नेपालको राष्ट्रिय चरा कुन हो?', 'डाँफे', 'रङ्गीचङ्गी डाँफे हिमाली भेगमा पाइने राष्ट्रिय चरा हो।'],
  ['नेपालको राष्ट्रिय जनावर कुन हो?', 'गाई', 'संवैधानिक रूपमा गाई नेपालको राष्ट्रिय जनावर हो।'],
  ['"किताब" शब्दको बहुवचन रूप के हुन्छ?', 'किताबहरू', 'नेपालीमा सामान्यतया "-हरू" प्रत्यय जोडेर बहुवचन बनाइन्छ।'],
  ['"दाङ" जिल्ला कुन प्रदेशमा पर्छ?', 'लुम्बिनी प्रदेश', 'लमही र घोराही सहित दाङ लुम्बिनी प्रदेशमा पर्दछ।'],
  ['"सगरमाथा" को उचाइ कति मिटर छ?', '८,८४८.८६ मिटर', 'नेपाल र चीनले संयुक्त रूपमा प्रमाणित गरेको उचाइ ८,८४८.८६ मिटर हो।'],
  ['"मनास्लु" हिमाल कुन जिल्लामा पर्छ?', 'गोरखा', 'मनास्लु (८,१६३ मी.) गोरखा जिल्लामा अवस्थित छ।'],
  ['"नेपालको इतिहासमा एकीकरणको सुरुवात" कसले गरे?', 'पृथ्वीनारायण शाह', 'गोरखाबाट सुरु गरी पृथ्वीनारायण शाहले आधुनिक नेपाल एकीकरण गरे।'],
  ['लुम्बिनी कुन जिल्लामा पर्छ?', 'रुपन्देही', 'गौतम बुद्धको जन्मस्थल लुम्बिनी रुपन्देही जिल्लामा अवस्थित छ।'],
];

const BIO_FACTS: [string, string, string][] = [
  ['Mitochondria', 'Powerhouse of the cell (produces ATP)', 'Cell Biology'],
  ['Nucleus', 'Control center storing DNA', 'Cell Biology'],
  ['Ribosome', 'Site of protein synthesis', 'Cell Biology'],
  ['Chloroplast', 'Site of photosynthesis in plant cells', 'Cell Biology'],
  ['Cell Wall', 'Rigid outer protective layer in plant cells', 'Cell Biology'],
  ['Lysosome', 'Contains digestive enzymes for cell cleanup', 'Cell Biology'],
  ['Xylem', 'Transports water and minerals upward in plants', 'Plant Biology'],
  ['Phloem', 'Transports prepared food (glucose/sucrose) in plants', 'Plant Biology'],
  ['Stomata', 'Tiny leaf pores for gas exchange and transpiration', 'Plant Biology'],
  ['Chlorophyll', 'Green pigment that absorbs sunlight energy', 'Plant Biology'],
  ['Hemoglobin', 'Iron-rich protein carrying oxygen in blood', 'Human Biology'],
  ['Platelets', 'Blood components essential for clotting', 'Human Biology'],
  ['White Blood Cells', 'Defend the body against infections', 'Human Biology'],
  ['Red Blood Cells', 'Transport oxygen from lungs to tissues', 'Human Biology'],
  ['Cerebrum', 'Largest brain part responsible for thinking and memory', 'Human Biology'],
  ['Cerebellum', 'Controls body balance and posture', 'Human Biology'],
  ['Medulla Oblongata', 'Regulates involuntary breathing and heartbeat', 'Human Biology'],
  ['Nephron', 'Functional filtering unit of the kidney', 'Human Biology'],
  ['Alveoli', 'Tiny air sacs in lungs where gas exchange happens', 'Human Biology'],
  ['Insulin', 'Hormone regulating blood glucose levels', 'Human Biology'],
  ['Retina', 'Light-sensitive inner layer of the eye', 'Human Biology'],
  ['Cornea', 'Transparent front part of the eye refracting light', 'Human Biology'],
  ['Skin', 'Largest external organ of the human body', 'Human Biology'],
  ['Liver', 'Largest internal gland producing bile', 'Human Biology'],
  ['Femur', 'Longest and strongest bone in the human body', 'Human Biology'],
];

const HEALTH_VITAMINS: [string, string, string][] = [
  ['Vitamin A', 'Night blindness', 'Carrots, spinach, eggs'],
  ['Vitamin B1 (Thiamine)', 'Beriberi', 'Whole grains, beans, nuts'],
  ['Vitamin B3 (Niacin)', 'Pellagra', 'Peanuts, poultry, fish'],
  ['Vitamin B12', 'Pernicious anemia', 'Dairy, eggs, meat'],
  ['Vitamin C (Ascorbic acid)', 'Scurvy', 'Citrus fruits, amla, tomatoes'],
  ['Vitamin D', 'Rickets (weak bones)', 'Sunlight, fish, fortified milk'],
  ['Vitamin E', 'Nerve & muscle weakness', 'Almonds, sunflower seeds, spinach'],
  ['Vitamin K', 'Poor blood clotting', 'Green leafy vegetables'],
  ['Iron', 'Iron-deficiency anemia', 'Spinach, lentils, red meat'],
  ['Iodine', 'Goitre', 'Iodized salt, seafood'],
  ['Calcium', 'Osteoporosis / weak teeth', 'Milk, yogurt, sesame seeds'],
  ['Protein', 'Kwashiorkor', 'Beans, eggs, milk, meat'],
  ['Fluoride', 'Dental caries (tooth decay)', 'Fluoridated water, tea'],
  ['Potassium', 'Muscle cramps & fatigue', 'Bananas, potatoes, oranges'],
];

const MORAL_SCENARIOS: [string, string, string][] = [
  ['Finding a lost wallet on the school playground', 'Honesty', 'Returning lost property builds trust across the school community.'],
  ['Helping a classmate who missed lessons due to illness', 'Empathy', 'Caring for peers creates a supportive learning environment.'],
  ['Finishing homework before playing video games', 'Self-Discipline', 'Prioritizing duties leads to steady academic success.'],
  ['Speaking politely to elders, teachers, and juniors', 'Respect', 'Mutual respect strengthens relationships and harmony.'],
  ['Admitting a mistake instead of blaming someone else', 'Accountability', 'Owning up to actions shows maturity and courage.'],
  ['Turning off classroom lights and fans when leaving', 'Responsibility', 'Conserving energy helps both the school and the planet.'],
  ['Working together calmly on a group exhibition model', 'Teamwork', 'Shared effort multiplies creativity and quality.'],
  ['Thanking the bus driver and cleaners for their hard work', 'Gratitude', 'Appreciating everyone’s service promotes kindness.'],
  ['Refusing to copy answers during an examination', 'Integrity', 'True achievement comes from your own honest effort.'],
  ['Listening quietly while others share their opinions', 'Patience', 'Active listening ensures fair and thoughtful discussion.'],
  ['Protecting personal passwords and not bullying online', 'Digital Citizenship', 'Responsible online behavior keeps everyone safe.'],
  ['Placing litter strictly inside the school dustbin', 'Civic Sense', 'Clean surroundings reflect pride in our community.'],
  ['Treating classmates from every background equally', 'Fairness', 'Equality makes the school welcoming for every learner.'],
  ['Encouraging a friend who feels nervous before a speech', 'Compassion', 'Supportive words boost confidence and courage.'],
  ['Arriving at morning assembly on time every day', 'Punctuality', 'Respecting time prepares students for lifelong success.'],
  ['Planting and watering saplings on campus', 'Stewardship', 'Caring for nature safeguards our future.'],
  ['Keeping library books neat and returning them on time', 'Carefulness', 'Shared resources stay useful for every student.'],
  ['Solving a disagreement peacefully through dialogue', 'Peacefulness', 'Calm communication builds lasting friendships.'],
  ['Sharing study notes with a struggling friend', 'Generosity', 'Helping others reinforces your own understanding too.'],
  ['Standing up politely when someone is treated unfairly', 'Courage', 'Defending fairness protects the whole community.'],
];

const ECON_CONCEPTS: [string, string, string][] = [
  ['Gross Domestic Product (GDP)', 'Total value of final goods and services produced inside a country', 'Macroeconomics'],
  ['Inflation', 'Sustained rise in the general price level of goods and services', 'Macroeconomics'],
  ['Deflation', 'Sustained decline in the general price level of goods', 'Macroeconomics'],
  ['Law of Demand', 'Higher price leads to lower quantity demanded (ceteris paribus)', 'Microeconomics'],
  ['Law of Supply', 'Higher price encourages producers to supply a greater quantity', 'Microeconomics'],
  ['Opportunity Cost', 'Value of the next best alternative forgone when making a choice', 'Microeconomics'],
  ['Monopoly', 'Market structure dominated by a single seller with no close substitutes', 'Market Structure'],
  ['Oligopoly', 'Market dominated by a small number of interdependent firms', 'Market Structure'],
  ['Perfect Competition', 'Many buyers and sellers trading identical products with free entry', 'Market Structure'],
  ['Nepal Rastra Bank', 'Central bank of Nepal managing monetary policy and currency', 'Banking'],
  ['Fiscal Policy', 'Government use of taxation and public spending to influence the economy', 'Policy'],
  ['Monetary Policy', 'Central bank control of money supply and interest rates', 'Policy'],
  ['Equilibrium Price', 'Price where quantity demanded equals quantity supplied', 'Microeconomics'],
  ['Scarcity', 'Fundamental problem of unlimited wants vs. limited resources', 'Basics'],
  ['Marginal Utility', 'Additional satisfaction gained from consuming one extra unit', 'Microeconomics'],
  ['Balance of Trade', 'Difference between the value of a country’s exports and imports', 'Trade'],
  ['Human Development Index (HDI)', 'Composite measure of life expectancy, education, and income', 'Development'],
  ['Direct Tax', 'Tax whose burden cannot be shifted to another person (e.g., Income Tax)', 'Public Finance'],
  ['Indirect Tax', 'Tax collected via goods/services like VAT', 'Public Finance'],
  ['Unemployment Rate', 'Percentage of the labor force actively seeking but lacking work', 'Macroeconomics'],
  ['Subsidy', 'Financial grant from government lowering production cost', 'Public Finance'],
  ['Tariff', 'Tax levied on imported goods and services', 'Trade'],
  ['Remittance', 'Money sent home by citizens working abroad', 'Nepal Economy'],
  ['Deficit Budget', 'Government budget where expenditure exceeds revenue', 'Public Finance'],
];

const ACC_ACCOUNTS: [string, 'Asset' | 'Liability' | 'Expense' | 'Revenue' | 'Equity', string][] = [
  ['Cash in Hand', 'Asset', 'Resources owned by the business convertible to cash.'],
  ['Accounts Receivable (Debtors)', 'Asset', 'Amounts owed to the business by credit customers.'],
  ['Machinery & Equipment', 'Asset', 'Long-term fixed tangible assets used in operations.'],
  ['Land & Building', 'Asset', 'Long-term property owned by the enterprise.'],
  ['Inventory (Stock)', 'Asset', 'Goods held for sale in ordinary business operations.'],
  ['Accounts Payable (Creditors)', 'Liability', 'Short-term obligations owed to suppliers.'],
  ['Bank Loan', 'Liability', 'Borrowed funds repayable to a financial institution.'],
  ['Outstanding Rent', 'Liability', 'Unpaid expense due at the end of the accounting period.'],
  ['Salary Expense', 'Expense', 'Cost of compensating employees for services rendered.'],
  ['Rent Paid', 'Expense', 'Cost of occupying premises for business activities.'],
  ['Electricity Bill', 'Expense', 'Utility cost incurred during business operations.'],
  ['Depreciation', 'Expense', 'Allocation of fixed asset cost over its useful life.'],
  ['Sales Revenue', 'Revenue', 'Income earned from selling goods to customers.'],
  ['Commission Received', 'Revenue', 'Income earned for providing brokerage/sales services.'],
  ['Interest Earned', 'Revenue', 'Return received on deposits or investments.'],
  ['Owner’s Capital', 'Equity', 'Owner’s financial stake invested into the business.'],
  ['Retained Earnings', 'Equity', 'Accumulated profits kept inside the company.'],
  ['Prepaid Insurance', 'Asset', 'Insurance paid in advance representing future benefit.'],
  ['Unearned Revenue', 'Liability', 'Advance cash received before delivering goods/services.'],
  ['Office Furniture', 'Asset', 'Durable fixed asset supporting daily administration.'],
  ['Notes Payable', 'Liability', 'Formal written promise to pay a specified sum.'],
  ['Goodwill', 'Asset', 'Intangible asset representing brand reputation.'],
  ['Advertising Expense', 'Expense', 'Cost of promoting products or services.'],
  ['Service Income', 'Revenue', 'Fees earned by rendering client services.'],
];

const COMP_CONCEPTS: [string, string, string][] = [
  ['Stack', 'LIFO (Last-In, First-Out) linear data structure', 'Data Structures'],
  ['Queue', 'FIFO (First-In, First-Out) linear data structure', 'Data Structures'],
  ['Compiler', 'Translates entire high-level program into machine code at once', 'Software'],
  ['Interpreter', 'Translates and runs high-level code line by line', 'Software'],
  ['Firewall', 'Monitors and filters incoming/outgoing network traffic', 'Security'],
  ['Phishing', 'Fraudulent attempt to steal credentials via fake messages', 'Security'],
  ['Primary Key', 'Unique identifier for each row in a relational database table', 'Database'],
  ['SQL SELECT', 'Command used to retrieve records from a database table', 'Database'],
  ['Algorithm', 'Step-by-step finite procedure to solve a problem', 'Programming'],
  ['Flowchart', 'Diagrammatic representation of program logic flow', 'Programming'],
  ['Router', 'Network device forwarding data packets across different networks', 'Networking'],
  ['Switch', 'Connects devices inside the same LAN using MAC addresses', 'Networking'],
  ['RAM', 'Volatile main memory storing actively running programs', 'Hardware'],
  ['ROM', 'Non-volatile memory holding startup firmware instructions', 'Hardware'],
  ['SSD', 'Fast flash-based storage with no moving mechanical parts', 'Storage'],
  ['Operating System', 'System software managing hardware resources and user programs', 'Software'],
  ['IP Address', 'Unique numerical label assigned to a device on a network', 'Networking'],
  ['DNS', 'Translates human-friendly domain names into IP addresses', 'Networking'],
  ['Encryption', 'Converts readable plaintext into secure ciphertext', 'Security'],
  ['HTML', 'Markup language defining the structure of web pages', 'Web'],
  ['CSS', 'Stylesheet language controlling visual design and layout', 'Web'],
  ['JavaScript', 'Scripting language enabling interactive behavior in browsers', 'Web'],
];

// ---------- Per-Subject 105 Unique Question Builders ----------

function generateMathQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Mathematics';

  for (let i = 0; !c.full && i < 240; i++) {
    const seed = classLevel * 1000 + i * 37;
    const diff = makeDiff(i);
    const id = `math-c${classLevel}-${i}`;

    if (classLevel <= 3) {
      const a = 1 + ((i * 3 + classLevel) % (12 + classLevel * 8));
      const b = 1 + ((i * 5 + classLevel * 2) % (10 + classLevel * 6));
      if (i % 4 === 0) {
        c.add({ id, question: `What is ${a} + ${b}?`, type: 'MCQ', options: makeNumericOptions(a + b, seed), correctAnswer: String(a + b), explanation: `${a} + ${b} = ${a + b}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Addition', difficulty: diff, language: 'English' });
      } else if (i % 4 === 1) {
        const big = a + b + 2;
        c.add({ id, question: `What is ${big} − ${b}?`, type: 'MCQ', options: makeNumericOptions(big - b, seed), correctAnswer: String(big - b), explanation: `${big} − ${b} = ${big - b}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Subtraction', difficulty: diff, language: 'English' });
      } else if (i % 4 === 2) {
        const m1 = 2 + (i % (6 + classLevel));
        const m2 = 2 + (Math.floor(i / 4) % 10);
        c.add({ id, question: `What is ${m1} × ${m2}?`, type: 'MCQ', options: makeNumericOptions(m1 * m2, seed), correctAnswer: String(m1 * m2), explanation: `${m1} × ${m2} = ${m1 * m2}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Multiplication', difficulty: diff, language: 'English' });
      } else {
        const sum = a + b;
        const ok = i % 2 === 0;
        c.add({ id, question: `${a} + ${b} = ${ok ? sum : sum + 3}.`, type: 'True/False', options: ['True', 'False'], correctAnswer: ok ? 'True' : 'False', explanation: `The exact sum of ${a} + ${b} is ${sum}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Addition', difficulty: diff, language: 'English' });
      }
    } else if (classLevel <= 7) {
      const k = Math.floor(i / 5);
      const m = i % 5;
      if (m === 0) {
        const a = 5 + k + classLevel;
        const b = 4 + ((k * 3) % 15);
        c.add({ id, question: `Calculate the product: ${a} × ${b} = ?`, type: 'MCQ', options: makeNumericOptions(a * b, seed), correctAnswer: String(a * b), explanation: `${a} × ${b} = ${a * b}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Multiplication', difficulty: diff, language: 'English' });
      } else if (m === 1) {
        const divisor = 3 + (k % 12);
        const quotient = 5 + k;
        const dividend = divisor * quotient;
        c.add({ id, question: `What is ${dividend} ÷ ${divisor}?`, type: 'MCQ', options: makeNumericOptions(quotient, seed), correctAnswer: String(quotient), explanation: `${dividend} ÷ ${divisor} = ${quotient}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Division', difficulty: diff, language: 'English' });
      } else if (m === 2) {
        const pct = [10, 15, 20, 25, 30, 40, 50, 75][k % 8];
        const base = (k + 2) * 20;
        const ans = Math.round((pct / 100) * base);
        c.add({ id, question: `What is ${pct}% of ${base}?`, type: 'MCQ', options: makeNumericOptions(ans, seed), correctAnswer: String(ans), explanation: `(${pct}/100) × ${base} = ${ans}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Percentage', difficulty: diff, language: 'English' });
      } else if (m === 3) {
        const l = 6 + k;
        const w = 3 + ((k * 2) % 14);
        const isArea = k % 2 === 0;
        const ans = isArea ? l * w : 2 * (l + w);
        c.add({ id, question: `A rectangle is ${l} cm long and ${w} cm wide. Find its ${isArea ? 'area' : 'perimeter'}.`, type: 'MCQ', options: makeNumericOptions(ans, seed, isArea ? ' cm²' : ' cm'), correctAnswer: `${ans}${isArea ? ' cm²' : ' cm'}`, explanation: isArea ? `Area = ${l} × ${w} = ${ans} cm².` : `Perimeter = 2(${l}+${w}) = ${ans} cm.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Mensuration', difficulty: diff, language: 'English' });
      } else {
        const x = 2 + k;
        const a = 2 + (k % 5);
        const b = 3 + (k * 2);
        const rhs = a * x + b;
        c.add({ id, question: `Solve for x: ${a}x + ${b} = ${rhs}. The value of x is ____.`, type: 'Fill in the Blanks', correctAnswer: String(x), explanation: `${a}x = ${rhs - b}, so x = ${x}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Algebra', difficulty: diff, language: 'English' });
      }
    } else {
      const k = Math.floor(i / 5);
      const m = i % 5;
      if (m === 0) {
        const x = 2 + k;
        const a = 2 + (k % 6);
        const b = 5 + k * 3;
        const rhs = a * x - b;
        c.add({ id, question: `Solve the linear equation: ${a}x − ${b} = ${rhs}. What is x?`, type: 'MCQ', options: makeNumericOptions(x, seed), correctAnswer: String(x), explanation: `${a}x = ${rhs + b}, therefore x = ${x}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Algebra', difficulty: diff, language: 'English' });
      } else if (m === 1) {
        const n = 4 + k + classLevel;
        c.add({ id, question: `What is the square root of ${n * n}?`, type: 'MCQ', options: makeNumericOptions(n, seed), correctAnswer: String(n), explanation: `${n}² = ${n * n}, so √${n * n} = ${n}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Numbers & Roots', difficulty: diff, language: 'English' });
      } else if (m === 2) {
        const start = 2 + k * 2;
        const step = 3 + (k % 6);
        const mean = start + 2 * step;
        const seq = [start, start + step, mean, start + 3 * step, start + 4 * step];
        c.add({ id, question: `Find the arithmetic mean of: ${seq.join(', ')}.`, type: 'MCQ', options: makeNumericOptions(mean, seed), correctAnswer: String(mean), explanation: `Mean of the 5 evenly spaced values is ${mean}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Statistics', difficulty: diff, language: 'English' });
      } else if (m === 3) {
        const p = 1000 * (k + 2);
        const r = 5 + (k % 8);
        const t = 1 + (k % 5);
        const si = Math.round((p * r * t) / 100);
        c.add({ id, question: `Find simple interest on Rs. ${p} at ${r}% p.a. for ${t} year(s).`, type: 'MCQ', options: makeNumericOptions(si, seed), correctAnswer: String(si), explanation: `SI = (${p} × ${t} × ${r}) / 100 = Rs. ${si}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Simple Interest', difficulty: diff, language: 'English' });
      } else {
        const a = 2 + k;
        const exp = 2 + (k % 4);
        const val = a * exp;
        c.add({ id, question: `For f(x) = ${a}x^${exp}, the coefficient of x^${exp - 1} in f'(x) is ____.`, type: 'Fill in the Blanks', correctAnswer: String(val), explanation: `By power rule, d/dx(${a}x^${exp}) = ${val}x^${exp - 1}.`, classRange: [classLevel, classLevel], subject: subj, topic: classLevel >= 11 ? 'Calculus' : 'Algebra', difficulty: 'Hard', language: 'English' });
      }
    }
  }
  return c.items;
}

function generateOptionalMathQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Optional Math';
  const trigTable: [string, string][] = [
    ['sin(0°)', '0'], ['sin(30°)', '1/2'], ['sin(90°)', '1'], ['cos(0°)', '1'],
    ['cos(60°)', '1/2'], ['cos(90°)', '0'], ['tan(0°)', '0'], ['tan(45°)', '1'],
    ['cot(45°)', '1'], ['sec(0°)', '1'], ['cosec(90°)', '1'], ['sin²θ + cos²θ', '1'],
    ['sec²θ − tan²θ', '1'], ['cosec²θ − cot²θ', '1'],
  ];
  const trigVals = ['0', '1/2', '1', '-1', '2', '√3/2', '√3'];

  trigTable.forEach(([expr, ans], i) => {
    c.add({ id: `om-trig-${classLevel}-${i}`, question: `What is the exact value of ${expr}?`, type: 'MCQ', options: pickFromPool(trigVals, ans, i + 7), correctAnswer: ans, explanation: `${expr} = ${ans}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Trigonometry', difficulty: makeDiff(i), language: 'English' });
  });

  for (let k = 0; !c.full && k < 120; k++) {
    const seed = classLevel * 2100 + k * 23;
    const a = 1 + (k % 8);
    const b = 1 + (Math.floor(k / 3) % 7);
    const cc = 1 + ((k * 2) % 6);
    const d = 2 + ((k + classLevel) % 9);
    const det = a * d - b * cc;
    c.add({ id: `om-mat-${classLevel}-${k}`, question: `Find the determinant of matrix [[${a}, ${b}], [${cc}, ${d}]].`, type: 'MCQ', options: makeNumericOptions(det, seed), correctAnswer: String(det), explanation: `det = (${a}×${d}) − (${b}×${cc}) = ${det}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Matrices', difficulty: makeDiff(k), language: 'English' });

    const x1 = 2 * (1 + k);
    const x2 = 2 * (3 + k * 2);
    const y1 = 2 * (1 + (k % 8));
    const y2 = 2 * (2 + ((k * 3) % 9));
    const ans = `(${(x1 + x2) / 2}, ${(y1 + y2) / 2})`;
    c.add({ id: `om-mid-${classLevel}-${k}`, question: `Find the midpoint of (${x1}, ${y1}) and (${x2}, ${y2}).`, type: 'MCQ', options: [ans, `(${(x1 + x2) / 2 + 1}, ${(y1 + y2) / 2})`, `(${(x1 + x2) / 2}, ${(y1 + y2) / 2 + 2})`, `(${(x1 + x2) / 2 - 1}, ${(y1 + y2) / 2 - 1})`], correctAnswer: ans, explanation: `Midpoint formula gives ${ans}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Coordinate Geometry', difficulty: makeDiff(k + 1), language: 'English' });

    const a1 = 2 + k;
    const step = 2 + (k % 6);
    const n = 5 + (k % 7);
    const tn = a1 + (n - 1) * step;
    c.add({ id: `om-ap-${classLevel}-${k}`, question: `Find term #${n} of the arithmetic sequence ${a1}, ${a1 + step}, ${a1 + 2 * step}, ...`, type: 'MCQ', options: makeNumericOptions(tn, seed + 5), correctAnswer: String(tn), explanation: `t_${n} = ${a1} + ${n - 1}×${step} = ${tn}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Sequences & Series', difficulty: makeDiff(k + 2), language: 'English' });

    const vx1 = 1 + (k % 7);
    const vy1 = 2 + ((k + 2) % 8);
    const vx2 = 1 + (Math.floor(k / 2) % 7);
    const vy2 = 1 + ((k * 3) % 6);
    const dot = vx1 * vx2 + vy1 * vy2;
    c.add({ id: `om-vec-${classLevel}-${k}`, question: `The dot product of vectors (${vx1}, ${vy1}) and (${vx2}, ${vy2}) is ____.`, type: 'Fill in the Blanks', correctAnswer: String(dot), explanation: `(${vx1}×${vx2}) + (${vy1}×${vy2}) = ${dot}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Vectors', difficulty: 'Hard', language: 'English' });
  }
  return c.items;
}

function generateScienceQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Science';
  const elSyms = ELEMENTS.map((e) => e[1]);
  const elNames = ELEMENTS.map((e) => e[0]);
  const bioNames = BIO_FACTS.map((b) => b[0]);
  const unitNames = SI_UNITS.map((u) => u[1]);

  ELEMENTS.forEach(([name, sym, num], i) => {
    c.add({ id: `sci-el-${classLevel}-${i}`, question: `What is the chemical symbol for ${name} (atomic number ${num})?`, type: 'MCQ', options: pickFromPool(elSyms, sym, classLevel * 31 + i), correctAnswer: sym, explanation: `${name} has symbol "${sym}".`, classRange: [classLevel, classLevel], subject: subj, topic: 'Chemistry', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `sci-eln-${classLevel}-${i}`, question: `Which element has the chemical symbol "${sym}"?`, type: 'MCQ', options: pickFromPool(elNames, name, classLevel * 17 + i), correctAnswer: name, explanation: `Symbol "${sym}" stands for ${name}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Chemistry', difficulty: makeDiff(i + 1), language: 'English' });
  });

  BIO_FACTS.forEach(([org, role, cat], i) => {
    c.add({ id: `sci-bio-${classLevel}-${i}`, question: `Which structure matches the role: "${role}"?`, type: 'MCQ', options: pickFromPool(bioNames, org, classLevel * 13 + i), correctAnswer: org, explanation: `${org} (${cat}) — ${role}.`, classRange: [classLevel, classLevel], subject: subj, topic: cat, difficulty: makeDiff(i), language: 'English' });
  });

  SI_UNITS.forEach(([qty, unit, sym], i) => {
    c.add({ id: `sci-si-${classLevel}-${i}`, question: `Which SI unit measures ${qty}?`, type: 'MCQ', options: pickFromPool(unitNames, unit, classLevel * 7 + i), correctAnswer: unit, explanation: `${qty} is measured in ${unit} (${sym}).`, classRange: [classLevel, classLevel], subject: subj, topic: 'Physics', difficulty: makeDiff(i), language: 'English' });
  });

  return c.items;
}

function generateEnglishQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'English';
  const synPool = ENG_SYNONYMS.map((p) => p[1]);
  const antPool = ENG_ANTONYMS.map((p) => p[1]);
  const plurPool = ENG_PLURALS.map((p) => p[1]);
  const v2Pool = ENG_VERBS.map((p) => p[1]);
  const v3Pool = ENG_VERBS.map((p) => p[2]);

  ENG_SYNONYMS.forEach(([w, syn], i) => {
    c.add({ id: `eng-syn-${classLevel}-${i}`, question: `Choose the best synonym (similar meaning) for "${w}".`, type: 'MCQ', options: pickFromPool(synPool, syn, classLevel * 11 + i), correctAnswer: syn, explanation: `"${w}" and "${syn}" mean nearly the same.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Vocabulary', difficulty: makeDiff(i), language: 'English' });
  });
  ENG_ANTONYMS.forEach(([w, ant], i) => {
    c.add({ id: `eng-ant-${classLevel}-${i}`, question: `Choose the correct antonym (opposite) for "${w}".`, type: 'MCQ', options: pickFromPool(antPool, ant, classLevel * 19 + i), correctAnswer: ant, explanation: `Opposite of "${w}" is "${ant}".`, classRange: [classLevel, classLevel], subject: subj, topic: 'Vocabulary', difficulty: makeDiff(i), language: 'English' });
  });
  ENG_PLURALS.forEach(([s, p], i) => {
    c.add({ id: `eng-pl-${classLevel}-${i}`, question: `What is the plural form of "${s}"?`, type: 'MCQ', options: pickFromPool(plurPool, p, classLevel * 23 + i), correctAnswer: p, explanation: `Plural of "${s}" is "${p}".`, classRange: [classLevel, classLevel], subject: subj, topic: 'English Grammar', difficulty: makeDiff(i), language: 'English' });
  });
  ENG_VERBS.forEach(([v1, v2, v3], i) => {
    c.add({ id: `eng-v2-${classLevel}-${i}`, question: `Select the simple past (V2) form of "${v1}".`, type: 'MCQ', options: pickFromPool(v2Pool, v2, classLevel * 29 + i), correctAnswer: v2, explanation: `${v1} – ${v2} – ${v3}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Verb Tenses', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `eng-v3-${classLevel}-${i}`, question: `Select the past participle (V3) form of "${v1}".`, type: 'MCQ', options: pickFromPool(v3Pool, v3, classLevel * 37 + i), correctAnswer: v3, explanation: `${v1} – ${v2} – ${v3}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Verb Tenses', difficulty: 'Medium', language: 'English' });
  });

  return c.items;
}

function generateNepaliQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Nepali';
  const antPool = NEPALI_ANTONYMS.map((p) => p[1]);
  const synPool = NEPALI_SYNONYMS.map((p) => p[1]);
  const gramPool = Array.from(new Set(NEPALI_GRAMMAR.map((g) => g[1])));

  NEPALI_ANTONYMS.forEach(([w, ant], i) => {
    c.add({ id: `nep-ant-${classLevel}-${i}`, question: `"${w}" शब्दको विपरीतार्थक (विलोम) शब्द कुन हो?`, type: 'MCQ', options: pickFromPool(antPool, ant, classLevel * 7 + i), correctAnswer: ant, explanation: `"${w}" को उल्टो अर्थ "${ant}" हो।`, classRange: [classLevel, classLevel], subject: subj, topic: 'Nepali Grammar', difficulty: makeDiff(i), language: 'Nepali' });
    c.add({ id: `nep-ant-rev-${classLevel}-${i}`, question: `"${ant}" शब्दको विपरीतार्थक शब्द कुन हो?`, type: 'MCQ', options: pickFromPool(NEPALI_ANTONYMS.map((x) => x[0]), w, classLevel * 11 + i), correctAnswer: w, explanation: `"${ant}" को विपरीतार्थक शब्द "${w}" हो।`, classRange: [classLevel, classLevel], subject: subj, topic: 'Nepali Grammar', difficulty: 'Medium', language: 'Nepali' });
  });

  NEPALI_SYNONYMS.forEach(([w, syn], i) => {
    c.add({ id: `nep-syn-${classLevel}-${i}`, question: `"${w}" शब्दको पर्यायवाची शब्द कुन हो?`, type: 'MCQ', options: pickFromPool(synPool, syn, classLevel * 13 + i), correctAnswer: syn, explanation: `"${w}" र "${syn}" समानार्थी शब्द हुन्।`, classRange: [classLevel, classLevel], subject: subj, topic: 'Nepali Grammar', difficulty: makeDiff(i), language: 'Nepali' });
  });

  NEPALI_GRAMMAR.forEach(([q, ans, exp], i) => {
    c.add({ id: `nep-gr-${classLevel}-${i}`, question: q, type: 'MCQ', options: pickFromPool(gramPool, ans, classLevel * 17 + i), correctAnswer: ans, explanation: exp, classRange: [classLevel, classLevel], subject: subj, topic: 'नेपाली व्याकरण र साहित्य', difficulty: makeDiff(i), language: 'Nepali' });
  });

  return c.items;
}

function generateSocialStudiesQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Social Studies';
  const allHQ = Array.from(new Set(NEPAL_DISTRICTS.map((d) => d[1])));
  const allProvs = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'];
  const allCaps = WORLD_COUNTRIES.map((x) => x[1]);
  const allOrgHQs = Array.from(new Set(ORGANIZATIONS.map((o) => o[1])));
  const allLocs = Array.from(new Set(MOUNTAINS.map((m) => m[2])));
  const allDates = IMPORTANT_DAYS.map((d) => d[0]);

  NEPAL_DISTRICTS.forEach(([dist, hq, prov], i) => {
    c.add({ id: `soc-hq-${classLevel}-${i}`, question: `What is the district headquarters of ${dist} District?`, type: 'MCQ', options: pickFromPool(allHQ, hq, classLevel * 5 + i), correctAnswer: hq, explanation: `${hq} is the HQ of ${dist} District (${prov} Province).`, classRange: [classLevel, classLevel], subject: subj, topic: 'Geography of Nepal', difficulty: makeDiff(i), language: 'English' });
    if (i < 25) {
      c.add({ id: `soc-pv-${classLevel}-${i}`, question: `${dist} District lies in which federal province of Nepal?`, type: 'MCQ', options: pickFromPool(allProvs, prov, classLevel * 11 + i), correctAnswer: prov, explanation: `${dist} belongs to ${prov} Province.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Civics & Provinces', difficulty: 'Easy', language: 'English' });
    }
  });
  WORLD_COUNTRIES.slice(0, 25).forEach(([country, cap], i) => {
    c.add({ id: `soc-cap-${classLevel}-${i}`, question: `What is the capital city of ${country}?`, type: 'MCQ', options: pickFromPool(allCaps, cap, classLevel * 7 + i), correctAnswer: cap, explanation: `${cap} is the capital of ${country}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'World Geography', difficulty: makeDiff(i), language: 'English' });
  });
  ORGANIZATIONS.forEach(([org, hq, purpose], i) => {
    c.add({ id: `soc-org-${classLevel}-${i}`, question: `Where is the headquarters of ${org}?`, type: 'MCQ', options: pickFromPool(allOrgHQs, hq, classLevel * 9 + i), correctAnswer: hq, explanation: `${org} (${purpose}) is based in ${hq}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'World Organizations', difficulty: 'Medium', language: 'English' });
  });
  MOUNTAINS.forEach(([peak, h, loc], i) => {
    c.add({ id: `soc-mtn-${classLevel}-${i}`, question: `Where is ${peak} (${h}) located?`, type: 'MCQ', options: pickFromPool(allLocs, loc, classLevel * 13 + i), correctAnswer: loc, explanation: `${peak} is located in ${loc}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Mountains & Landforms', difficulty: 'Medium', language: 'English' });
  });
  IMPORTANT_DAYS.forEach(([date, evt], i) => {
    c.add({ id: `soc-day-${classLevel}-${i}`, question: `When is ${evt} observed?`, type: 'MCQ', options: pickFromPool(allDates, date, classLevel * 17 + i), correctAnswer: date, explanation: `${evt} falls on ${date}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Heritage & Days', difficulty: 'Medium', language: 'English' });
  });

  return c.items;
}

function generateComputerQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Computer Science';
  const fullPool = TECH_ACRONYMS.map((t) => t[1]);
  const acrPool = TECH_ACRONYMS.map((t) => t[0]);
  const conceptPool = COMP_CONCEPTS.map((x) => x[0]);

  TECH_ACRONYMS.forEach(([acr, full, cat], i) => {
    c.add({ id: `comp-f-${classLevel}-${i}`, question: `What does "${acr}" stand for in Computer Science?`, type: 'MCQ', options: pickFromPool(fullPool, full, classLevel * 7 + i), correctAnswer: full, explanation: `${acr} = ${full} (${cat}).`, classRange: [classLevel, classLevel], subject: subj, topic: 'Computer Basics', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `comp-a-${classLevel}-${i}`, question: `Which acronym abbreviates "${full}"?`, type: 'MCQ', options: pickFromPool(acrPool, acr, classLevel * 11 + i), correctAnswer: acr, explanation: `"${full}" is shortened to ${acr}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Web Technology', difficulty: 'Easy', language: 'English' });
  });

  COMP_CONCEPTS.forEach(([term, desc, cat], i) => {
    c.add({ id: `comp-c-${classLevel}-${i}`, question: `Which term is described as: "${desc}"?`, type: 'MCQ', options: pickFromPool(conceptPool, term, classLevel * 13 + i), correctAnswer: term, explanation: `${term} (${cat}): ${desc}.`, classRange: [classLevel, classLevel], subject: subj, topic: cat, difficulty: makeDiff(i), language: 'English' });
  });

  for (let n = 4 + classLevel; !c.full && n < 80; n++) {
    const bin = n.toString(2);
    const opts = Array.from(new Set([bin, (n + 1).toString(2), (n + 2).toString(2), (n - 1).toString(2)])).sort();
    c.add({ id: `comp-bin-${classLevel}-${n}`, question: `Convert decimal ${n} into binary (base 2).`, type: 'MCQ', options: opts, correctAnswer: bin, explanation: `Decimal ${n} equals binary ${bin}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Number Systems', difficulty: 'Medium', language: 'English' });
  }

  return c.items;
}

function generateHealthQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Health & Population';
  const defPool = HEALTH_VITAMINS.map((v) => v[1]);
  const nutPool = HEALTH_VITAMINS.map((v) => v[0]);
  const srcPool = HEALTH_VITAMINS.map((v) => v[2]);
  const bioPool = BIO_FACTS.map((b) => b[0]);

  HEALTH_VITAMINS.forEach(([nut, def, src], i) => {
    c.add({ id: `hp-def-${classLevel}-${i}`, question: `A deficiency of ${nut} primarily causes which condition?`, type: 'MCQ', options: pickFromPool(defPool, def, classLevel * 5 + i), correctAnswer: def, explanation: `Lack of ${nut} (${src}) causes ${def}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Nutrition', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `hp-nut-${classLevel}-${i}`, question: `Which nutrient helps prevent ${def}?`, type: 'MCQ', options: pickFromPool(nutPool, nut, classLevel * 7 + i), correctAnswer: nut, explanation: `Adequate ${nut} prevents ${def}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Nutrition', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `hp-src-${classLevel}-${i}`, question: `Which food group is a rich source of ${nut}?`, type: 'MCQ', options: pickFromPool(srcPool, src, classLevel * 11 + i), correctAnswer: src, explanation: `${src} are great sources of ${nut}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Balanced Diet', difficulty: 'Easy', language: 'English' });
    c.add({ id: `hp-fib-${classLevel}-${i}`, question: `A shortage of ${nut} in the diet can lead to ____.`, type: 'Fill in the Blanks', correctAnswer: def, explanation: `${nut} deficiency leads to ${def}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Nutrition', difficulty: 'Medium', language: 'English' });
  });

  BIO_FACTS.forEach(([org, role], i) => {
    c.add({ id: `hp-bio-${classLevel}-${i}`, question: `Which body structure performs the role: "${role}"?`, type: 'MCQ', options: pickFromPool(bioPool, org, classLevel * 13 + i), correctAnswer: org, explanation: `${org}: ${role}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Human Body', difficulty: makeDiff(i), language: 'English' });
  });

  for (let i = 0; !c.full && i < 60; i++) {
    const w = 44 + i * 2;
    const h = [1.5, 1.6, 1.7, 1.8][i % 4];
    const bmi = (w / (h * h)).toFixed(1);
    const numBmi = Number(bmi);
    const opts = [bmi, (numBmi + 2.5).toFixed(1), Math.max(10, numBmi - 2.3).toFixed(1), (numBmi + 4.8).toFixed(1)];
    c.add({ id: `hp-bmi-${classLevel}-${i}`, question: `Calculate BMI (kg/m²) for weight ${w} kg and height ${h} m.`, type: 'MCQ', options: pickFromPool(opts, bmi, i * 17), correctAnswer: bmi, explanation: `BMI = ${w} ÷ (${h}²) = ${bmi}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Personal Health', difficulty: 'Hard', language: 'English' });
  }

  return c.items;
}

function generateMoralQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Moral Science';
  const valPool = MORAL_SCENARIOS.map((m) => m[1]);
  const oppPool = ['Selfishness', 'Dishonesty', 'Laziness', 'Disrespect', 'Cruelty', 'Greed', 'Anger'];

  MORAL_SCENARIOS.forEach(([scene, val, exp], i) => {
    c.add({ id: `mor-m1-${classLevel}-${i}`, question: `Which good value is best shown by: "${scene}"?`, type: 'MCQ', options: pickFromPool(valPool, val, classLevel * 7 + i), correctAnswer: val, explanation: exp, classRange: [classLevel, classLevel], subject: subj, topic: 'Good Character', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `mor-tf1-${classLevel}-${i}`, question: `${val} is demonstrated when ${scene.toLowerCase()}.`, type: 'True/False', options: ['True', 'False'], correctAnswer: 'True', explanation: exp, classRange: [classLevel, classLevel], subject: subj, topic: 'Ethics & Behavior', difficulty: 'Easy', language: 'English' });
    const bad = oppPool[i % oppPool.length];
    c.add({ id: `mor-tf2-${classLevel}-${i}`, question: `${bad} is the best value shown when ${scene.toLowerCase()}.`, type: 'True/False', options: ['True', 'False'], correctAnswer: 'False', explanation: `Actually, this shows ${val}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Ethics & Behavior', difficulty: 'Easy', language: 'English' });
    c.add({ id: `mor-fib-${classLevel}-${i}`, question: `Choosing "${scene.toLowerCase()}" reflects the moral value of ____.`, type: 'Fill in the Blanks', correctAnswer: val, explanation: exp, classRange: [classLevel, classLevel], subject: subj, topic: 'Good Character', difficulty: 'Medium', language: 'English' });
    c.add({ id: `mor-m2-${classLevel}-${i}`, question: `A student practicing ${val} would most likely do which of the following?`, type: 'MCQ', options: pickFromPool(MORAL_SCENARIOS.map((m) => m[0]), scene, classLevel * 19 + i), correctAnswer: scene, explanation: exp, classRange: [classLevel, classLevel], subject: subj, topic: 'Good Character', difficulty: 'Hard', language: 'English' });
  });

  // Add remaining positive character opposites to guarantee 105+
  ENG_ANTONYMS.slice(0, 20).forEach(([pos, neg], i) => {
    c.add({ id: `mor-ant-${classLevel}-${i}`, question: `Which trait is the opposite of "${neg}" in good character building?`, type: 'MCQ', options: pickFromPool(ENG_ANTONYMS.map((x) => x[0]), pos, i * 13), correctAnswer: pos, explanation: `"${pos}" stands opposite to "${neg}".`, classRange: [classLevel, classLevel], subject: subj, topic: 'Good Character', difficulty: 'Easy', language: 'English' });
  });

  return c.items;
}

function generateEconomicsQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Economics';
  const terms = ECON_CONCEPTS.map((e) => e[0]);

  ECON_CONCEPTS.forEach(([term, def, cat], i) => {
    c.add({ id: `econ-m-${classLevel}-${i}`, question: `Which economics concept is defined as: "${def}"?`, type: 'MCQ', options: pickFromPool(terms, term, classLevel * 7 + i), correctAnswer: term, explanation: `${term} (${cat}): ${def}.`, classRange: [classLevel, classLevel], subject: subj, topic: cat, difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `econ-tf-${classLevel}-${i}`, question: `${term}: ${def}.`, type: 'True/False', options: ['True', 'False'], correctAnswer: 'True', explanation: `Correct definition of ${term}.`, classRange: [classLevel, classLevel], subject: subj, topic: cat, difficulty: 'Easy', language: 'English' });
  });

  for (let k = 0; !c.full && k < 40; k++) {
    const oldP = 100 + k * 20;
    const pct = [5, 10, 15, 20, 25][k % 5];
    const newP = Math.round(oldP * (1 + pct / 100));
    c.add({ id: `econ-inf-${classLevel}-${k}`, question: `A price index moves from ${oldP} to ${newP}. What is the inflation rate?`, type: 'MCQ', options: makeNumericOptions(pct, k * 13, '%'), correctAnswer: `${pct}%`, explanation: `((${newP} − ${oldP}) / ${oldP}) × 100 = ${pct}%.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Inflation', difficulty: 'Medium', language: 'English' });

    const rev = 3000 + k * 400;
    const cost = 1500 + k * 250;
    c.add({ id: `econ-pr-${classLevel}-${k}`, question: `Total revenue is Rs. ${rev} and total cost is Rs. ${cost}. Find economic profit.`, type: 'MCQ', options: makeNumericOptions(rev - cost, k * 17), correctAnswer: String(rev - cost), explanation: `Profit = ${rev} − ${cost} = Rs. ${rev - cost}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Production & Cost', difficulty: 'Easy', language: 'English' });
  }

  return c.items;
}

function generateAccountancyQuestions(classLevel: number): QuizQuestion[] {
  const c = createCollector(105);
  const subj = 'Accountancy';
  const types = ['Asset', 'Liability', 'Expense', 'Revenue', 'Equity'];

  ACC_ACCOUNTS.forEach(([acc, cat, exp], i) => {
    c.add({ id: `acc-c-${classLevel}-${i}`, question: `How is "${acc}" classified in financial accounting?`, type: 'MCQ', options: pickFromPool(types, cat, classLevel * 9 + i), correctAnswer: cat, explanation: `${acc} is a(n) ${cat}. ${exp}`, classRange: [classLevel, classLevel], subject: subj, topic: 'Classification of Accounts', difficulty: makeDiff(i), language: 'English' });
    c.add({ id: `acc-tf-${classLevel}-${i}`, question: `In accounting, "${acc}" is classified as a(n) ${cat}.`, type: 'True/False', options: ['True', 'False'], correctAnswer: 'True', explanation: exp, classRange: [classLevel, classLevel], subject: subj, topic: 'Classification of Accounts', difficulty: 'Easy', language: 'English' });
  });

  for (let k = 0; !c.full && k < 40; k++) {
    const liab = 15000 + k * 5000;
    const eq = 25000 + k * 4000;
    c.add({ id: `acc-eq-${classLevel}-${k}`, question: `Liabilities = Rs. ${liab.toLocaleString()}, Equity = Rs. ${eq.toLocaleString()}. Total Assets = ?`, type: 'MCQ', options: makeNumericOptions(liab + eq, k * 11), correctAnswer: String(liab + eq), explanation: `Assets = ${liab} + ${eq} = Rs. ${liab + eq}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Accounting Equation', difficulty: 'Easy', language: 'English' });

    const cost = 40000 + k * 10000;
    const salv = 4000 + (k % 5) * 2000;
    const life = k % 2 === 0 ? 5 : 10;
    const dep = (cost - salv) / life;
    c.add({ id: `acc-dep-${classLevel}-${k}`, question: `Asset cost Rs. ${cost}, salvage Rs. ${salv}, useful life ${life} yrs. Annual SLM depreciation is:`, type: 'MCQ', options: makeNumericOptions(dep, k * 19), correctAnswer: String(dep), explanation: `(${cost} − ${salv}) / ${life} = Rs. ${dep}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Depreciation', difficulty: 'Medium', language: 'English' });

    const sales = 70000 + k * 8000;
    const cogs = 45000 + k * 5000;
    c.add({ id: `acc-gp-${classLevel}-${k}`, question: `If Net Sales = Rs. ${sales} and COGS = Rs. ${cogs}, Gross Profit = ____.`, type: 'Fill in the Blanks', correctAnswer: String(sales - cogs), explanation: `Gross Profit = ${sales} − ${cogs} = Rs. ${sales - cogs}.`, classRange: [classLevel, classLevel], subject: subj, topic: 'Final Accounts', difficulty: 'Medium', language: 'English' });
  }

  return c.items;
}

const subjectCache = new Map<string, QuizQuestion[]>();

export function getQuestionsForClassSubject(classLevel: number, subject: string): QuizQuestion[] {
  const key = `${classLevel}::${subject}`;
  const cached = subjectCache.get(key);
  if (cached) return cached;

  let pool: QuizQuestion[];
  switch (subject) {
    case 'General Knowledge (GK)':
      pool = getGkQuestionBank();
      break;
    case 'Mathematics':
      pool = generateMathQuestions(classLevel);
      break;
    case 'Optional Math':
      pool = generateOptionalMathQuestions(classLevel);
      break;
    case 'Science':
      pool = generateScienceQuestions(classLevel);
      break;
    case 'English':
      pool = generateEnglishQuestions(classLevel);
      break;
    case 'Nepali':
      pool = generateNepaliQuestions(classLevel);
      break;
    case 'Social Studies':
      pool = generateSocialStudiesQuestions(classLevel);
      break;
    case 'Computer Science':
      pool = generateComputerQuestions(classLevel);
      break;
    case 'Health & Population':
      pool = generateHealthQuestions(classLevel);
      break;
    case 'Moral Science':
      pool = generateMoralQuestions(classLevel);
      break;
    case 'Economics':
      pool = generateEconomicsQuestions(classLevel);
      break;
    case 'Accountancy':
      pool = generateAccountancyQuestions(classLevel);
      break;
    default:
      pool = getGkQuestionBank();
  }

  subjectCache.set(key, pool);
  return pool;
}

export function getOfflineBankTotals(): {
  gkCount: number;
  perClassSubject: number;
  totalClassSubjectCombinations: number;
  totalOfflineQuestions: number;
} {
  const gkCount = getGkQuestionBank().length;
  const totalClassSubjectCombinations = 8 * 8 + 4 * 11; // 108 class×subject pairs
  const perClassSubject = 105;
  return {
    gkCount,
    perClassSubject,
    totalClassSubjectCombinations,
    totalOfflineQuestions: gkCount + totalClassSubjectCombinations * perClassSubject,
  };
}
