import { Difficulty, QuizQuestion } from '../types/quiz';

/**
 * Deterministic helper to pick 3 plausible distractors from the same category.
 */
function pickDistractors(pool: string[], correct: string, seed: number): string[] {
  const candidates = pool.filter((item) => item !== correct);
  const unique = Array.from(new Set(candidates));
  const picked: string[] = [];
  let idx = Math.abs(seed) % unique.length;
  let step = 0;
  while (picked.length < 3 && step < unique.length * 2) {
    const val = unique[idx % unique.length];
    if (!picked.includes(val)) picked.push(val);
    idx = (idx + 7 + (seed % 5)) % unique.length;
    step += 1;
  }
  // Ensure deterministic shuffled option order
  const opts = [correct, ...picked].slice(0, 4);
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.abs(seed * 31 + i * 17) % (i + 1);
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}

// 1. All 77 Districts of Nepal: [District, Headquarters, Province]
export const NEPAL_DISTRICTS: [string, string, string][] = [
  // Koshi (14)
  ['Bhojpur', 'Bhojpur', 'Koshi'],
  ['Dhankuta', 'Dhankuta', 'Koshi'],
  ['Ilam', 'Ilam', 'Koshi'],
  ['Jhapa', 'Bhadrapur', 'Koshi'],
  ['Khotang', 'Diktel', 'Koshi'],
  ['Morang', 'Biratnagar', 'Koshi'],
  ['Okhaldhunga', 'Siddhicharan', 'Koshi'],
  ['Panchthar', 'Phidim', 'Koshi'],
  ['Sankhuwasabha', 'Khandbari', 'Koshi'],
  ['Solukhumbu', 'Salleri', 'Koshi'],
  ['Sunsari', 'Inaruwa', 'Koshi'],
  ['Taplejung', 'Phungling', 'Koshi'],
  ['Terhathum', 'Myanglung', 'Koshi'],
  ['Udayapur', 'Gaighat', 'Koshi'],
  // Madhesh (8)
  ['Bara', 'Kalaiya', 'Madhesh'],
  ['Dhanusha', 'Janakpurdham', 'Madhesh'],
  ['Mahottari', 'Jaleshwar', 'Madhesh'],
  ['Parsa', 'Birgunj', 'Madhesh'],
  ['Rautahat', 'Gaur', 'Madhesh'],
  ['Saptari', 'Rajbiraj', 'Madhesh'],
  ['Sarlahi', 'Malangwa', 'Madhesh'],
  ['Siraha', 'Siraha', 'Madhesh'],
  // Bagmati (13)
  ['Bhaktapur', 'Bhaktapur', 'Bagmati'],
  ['Chitwan', 'Bharatpur', 'Bagmati'],
  ['Dhading', 'Nilkantha', 'Bagmati'],
  ['Dolakha', 'Charikot', 'Bagmati'],
  ['Kathmandu', 'Kathmandu', 'Bagmati'],
  ['Kavrepalanchok', 'Dhulikhel', 'Bagmati'],
  ['Lalitpur', 'Patan', 'Bagmati'],
  ['Makwanpur', 'Hetauda', 'Bagmati'],
  ['Nuwakot', 'Bidur', 'Bagmati'],
  ['Ramechhap', 'Manthali', 'Bagmati'],
  ['Rasuwa', 'Dhunche', 'Bagmati'],
  ['Sindhuli', 'Kamalamai', 'Bagmati'],
  ['Sindhupalchok', 'Chautara', 'Bagmati'],
  // Gandaki (11)
  ['Baglung', 'Baglung', 'Gandaki'],
  ['Gorkha', 'Gorkha', 'Gandaki'],
  ['Kaski', 'Pokhara', 'Gandaki'],
  ['Lamjung', 'Besisahar', 'Gandaki'],
  ['Manang', 'Chame', 'Gandaki'],
  ['Mustang', 'Jomsom', 'Gandaki'],
  ['Myagdi', 'Beni', 'Gandaki'],
  ['Nawalpur', 'Kawasoti', 'Gandaki'],
  ['Parbat', 'Kusma', 'Gandaki'],
  ['Syangja', 'Putalibazar', 'Gandaki'],
  ['Tanahun', 'Damauli', 'Gandaki'],
  // Lumbini (12)
  ['Arghakhanchi', 'Sandhikharka', 'Lumbini'],
  ['Banke', 'Nepalgunj', 'Lumbini'],
  ['Bardiya', 'Gulariya', 'Lumbini'],
  ['Dang', 'Ghorahi', 'Lumbini'],
  ['Eastern Rukum', 'Rukumkot', 'Lumbini'],
  ['Gulmi', 'Tamghas', 'Lumbini'],
  ['Kapilvastu', 'Taulihawa', 'Lumbini'],
  ['Palpa', 'Tansen', 'Lumbini'],
  ['Parasi', 'Ramgram', 'Lumbini'],
  ['Pyuthan', 'Pyuthan', 'Lumbini'],
  ['Rolpa', 'Liwang', 'Lumbini'],
  ['Rupandehi', 'Siddharthanagar', 'Lumbini'],
  // Karnali (10)
  ['Dailekh', 'Narayan', 'Karnali'],
  ['Dolpa', 'Dunai', 'Karnali'],
  ['Humla', 'Simikot', 'Karnali'],
  ['Jajarkot', 'Khalanga', 'Karnali'],
  ['Jumla', 'Chandannath', 'Karnali'],
  ['Kalikot', 'Manma', 'Karnali'],
  ['Mugu', 'Gamgadhi', 'Karnali'],
  ['Salyan', 'Salyan', 'Karnali'],
  ['Surkhet', 'Birendranagar', 'Karnali'],
  ['Western Rukum', 'Musikot', 'Karnali'],
  // Sudurpashchim (9)
  ['Achham', 'Mangalsen', 'Sudurpashchim'],
  ['Baitadi', 'Dasharathchand', 'Sudurpashchim'],
  ['Bajhang', 'Chainpur', 'Sudurpashchim'],
  ['Bajura', 'Martadi', 'Sudurpashchim'],
  ['Dadeldhura', 'Amargadhi', 'Sudurpashchim'],
  ['Darchula', 'Khalanga', 'Sudurpashchim'],
  ['Doti', 'Dipayal Silgadhi', 'Sudurpashchim'],
  ['Kailali', 'Dhangadhi', 'Sudurpashchim'],
  ['Kanchanpur', 'Bhimdatta', 'Sudurpashchim'],
];

// 2. World Countries, Capitals & Currencies (80 entries)
export const WORLD_COUNTRIES: [string, string, string][] = [
  ['Nepal', 'Kathmandu', 'Nepalese Rupee'],
  ['India', 'New Delhi', 'Indian Rupee'],
  ['China', 'Beijing', 'Yuan (Renminbi)'],
  ['Bhutan', 'Thimphu', 'Ngultrum'],
  ['Bangladesh', 'Dhaka', 'Taka'],
  ['Sri Lanka', 'Sri Jayawardenepura Kotte', 'Sri Lankan Rupee'],
  ['Pakistan', 'Islamabad', 'Pakistani Rupee'],
  ['Maldives', 'Male', 'Rufiyaa'],
  ['Afghanistan', 'Kabul', 'Afghani'],
  ['Japan', 'Tokyo', 'Yen'],
  ['South Korea', 'Seoul', 'Won'],
  ['Thailand', 'Bangkok', 'Baht'],
  ['Vietnam', 'Hanoi', 'Dong'],
  ['Malaysia', 'Kuala Lumpur', 'Ringgit'],
  ['Singapore', 'Singapore', 'Singapore Dollar'],
  ['Indonesia', 'Jakarta', 'Rupiah'],
  ['Philippines', 'Manila', 'Peso'],
  ['Myanmar', 'Naypyidaw', 'Kyat'],
  ['United Arab Emirates', 'Abu Dhabi', 'Dirham'],
  ['Saudi Arabia', 'Riyadh', 'Riyal'],
  ['Qatar', 'Doha', 'Qatari Riyal'],
  ['Israel', 'Jerusalem', 'Shekel'],
  ['Turkey', 'Ankara', 'Turkish Lira'],
  ['Iran', 'Tehran', 'Iranian Rial'],
  ['Russia', 'Moscow', 'Ruble'],
  ['United Kingdom', 'London', 'Pound Sterling'],
  ['France', 'Paris', 'Euro'],
  ['Germany', 'Berlin', 'Euro'],
  ['Italy', 'Rome', 'Euro'],
  ['Spain', 'Madrid', 'Euro'],
  ['Portugal', 'Lisbon', 'Euro'],
  ['Netherlands', 'Amsterdam', 'Euro'],
  ['Belgium', 'Brussels', 'Euro'],
  ['Switzerland', 'Bern', 'Swiss Franc'],
  ['Austria', 'Vienna', 'Euro'],
  ['Norway', 'Oslo', 'Norwegian Krone'],
  ['Sweden', 'Stockholm', 'Swedish Krona'],
  ['Denmark', 'Copenhagen', 'Danish Krone'],
  ['Finland', 'Helsinki', 'Euro'],
  ['Poland', 'Warsaw', 'Zloty'],
  ['Greece', 'Athens', 'Euro'],
  ['Ukraine', 'Kyiv', 'Hryvnia'],
  ['Czech Republic', 'Prague', 'Czech Koruna'],
  ['Hungary', 'Budapest', 'Forint'],
  ['Ireland', 'Dublin', 'Euro'],
  ['United States', 'Washington, D.C.', 'US Dollar'],
  ['Canada', 'Ottawa', 'Canadian Dollar'],
  ['Mexico', 'Mexico City', 'Mexican Peso'],
  ['Brazil', 'Brasilia', 'Brazilian Real'],
  ['Argentina', 'Buenos Aires', 'Argentine Peso'],
  ['Chile', 'Santiago', 'Chilean Peso'],
  ['Peru', 'Lima', 'Sol'],
  ['Colombia', 'Bogota', 'Colombian Peso'],
  ['Cuba', 'Havana', 'Cuban Peso'],
  ['Jamaica', 'Kingston', 'Jamaican Dollar'],
  ['Australia', 'Canberra', 'Australian Dollar'],
  ['New Zealand', 'Wellington', 'New Zealand Dollar'],
  ['Fiji', 'Suva', 'Fijian Dollar'],
  ['Egypt', 'Cairo', 'Egyptian Pound'],
  ['South Africa', 'Pretoria', 'Rand'],
  ['Kenya', 'Nairobi', 'Kenyan Shilling'],
  ['Nigeria', 'Abuja', 'Naira'],
  ['Ethiopia', 'Addis Ababa', 'Birr'],
  ['Ghana', 'Accra', 'Cedi'],
  ['Morocco', 'Rabat', 'Moroccan Dirham'],
  ['Tanzania', 'Dodoma', 'Tanzanian Shilling'],
  ['Uganda', 'Kampala', 'Ugandan Shilling'],
  ['Algeria', 'Algiers', 'Algerian Dinar'],
  ['Zimbabwe', 'Harare', 'Zimbabwean Dollar'],
  ['Iceland', 'Reykjavik', 'Icelandic Krona'],
  ['Romania', 'Bucharest', 'Leu'],
  ['Bulgaria', 'Sofia', 'Lev'],
  ['Croatia', 'Zagreb', 'Euro'],
  ['New Caledonia', 'Noumea', 'CFP Franc'],
  ['Mongolia', 'Ulaanbaatar', 'Tugrik'],
  ['Kazakhstan', 'Astana', 'Tenge'],
  ['Uzbekistan', 'Tashkent', 'Som'],
  ['Oman', 'Muscat', 'Omani Rial'],
  ['Kuwait', 'Kuwait City', 'Kuwaiti Dinar'],
  ['Bahrain', 'Manama', 'Bahraini Dinar'],
];

// 3. Chemical Elements: [Name, Symbol, AtomicNumber, Category]
export const ELEMENTS: [string, string, number, string][] = [
  ['Hydrogen', 'H', 1, 'Non-metal'],
  ['Helium', 'He', 2, 'Noble gas'],
  ['Lithium', 'Li', 3, 'Alkali metal'],
  ['Beryllium', 'Be', 4, 'Metal'],
  ['Boron', 'B', 5, 'Metalloid'],
  ['Carbon', 'C', 6, 'Non-metal'],
  ['Nitrogen', 'N', 7, 'Non-metal'],
  ['Oxygen', 'O', 8, 'Non-metal'],
  ['Fluorine', 'F', 9, 'Halogen'],
  ['Neon', 'Ne', 10, 'Noble gas'],
  ['Sodium', 'Na', 11, 'Alkali metal'],
  ['Magnesium', 'Mg', 12, 'Metal'],
  ['Aluminium', 'Al', 13, 'Metal'],
  ['Silicon', 'Si', 14, 'Metalloid'],
  ['Phosphorus', 'P', 15, 'Non-metal'],
  ['Sulfur', 'S', 16, 'Non-metal'],
  ['Chlorine', 'Cl', 17, 'Halogen'],
  ['Argon', 'Ar', 18, 'Noble gas'],
  ['Potassium', 'K', 19, 'Alkali metal'],
  ['Calcium', 'Ca', 20, 'Metal'],
  ['Iron', 'Fe', 26, 'Transition metal'],
  ['Copper', 'Cu', 29, 'Transition metal'],
  ['Zinc', 'Zn', 30, 'Transition metal'],
  ['Silver', 'Ag', 47, 'Transition metal'],
  ['Tin', 'Sn', 50, 'Metal'],
  ['Iodine', 'I', 53, 'Halogen'],
  ['Gold', 'Au', 79, 'Transition metal'],
  ['Mercury', 'Hg', 80, 'Liquid metal'],
  ['Lead', 'Pb', 82, 'Metal'],
  ['Uranium', 'U', 92, 'Actinide'],
  ['Cobalt', 'Co', 27, 'Transition metal'],
  ['Nickel', 'Ni', 28, 'Transition metal'],
  ['Platinum', 'Pt', 78, 'Transition metal'],
  ['Titanium', 'Ti', 22, 'Transition metal'],
  ['Chromium', 'Cr', 24, 'Transition metal'],
  ['Manganese', 'Mn', 25, 'Transition metal'],
  ['Bromine', 'Br', 35, 'Halogen'],
  ['Tungsten', 'W', 74, 'Transition metal'],
  ['Radium', 'Ra', 88, 'Metal'],
  ['Krypton', 'Kr', 36, 'Noble gas'],
];

// 4. Inventions & Discoveries: [Item, Inventor/Discoverer, Note]
export const INVENTIONS: [string, string, string][] = [
  ['Telephone', 'Alexander Graham Bell', 'Patented in 1876'],
  ['Light Bulb (practical incandescent)', 'Thomas Edison', 'Commercialized in 1879'],
  ['Airplane', 'Wright Brothers', 'First powered flight in 1903'],
  ['World Wide Web', 'Tim Berners-Lee', 'Invented at CERN in 1989'],
  ['Steam Engine (improved)', 'James Watt', 'Key driver of the Industrial Revolution'],
  ['Radio', 'Guglielmo Marconi', 'First transatlantic radio transmission'],
  ['Penicillin', 'Alexander Fleming', 'Discovered the first true antibiotic in 1928'],
  ['Theory of Relativity', 'Albert Einstein', 'Published Special (1905) and General (1915) Relativity'],
  ['Laws of Motion & Gravity', 'Isaac Newton', 'Published in Principia Mathematica (1687)'],
  ['Printing Press (movable type)', 'Johannes Gutenberg', 'Built in Germany around 1440'],
  ['Vaccination (smallpox)', 'Edward Jenner', 'Introduced the first successful vaccine in 1796'],
  ['Radioactivity', 'Henri Becquerel', 'Later researched extensively by Marie Curie'],
  ['Radium & Polonium', 'Marie Curie', 'First person to win two Nobel Prizes in different sciences'],
  ['Dynamite', 'Alfred Nobel', 'Endowed the Nobel Prizes'],
  ['Computer (Analytical Engine)', 'Charles Babbage', 'Widely called the Father of the Computer'],
  ['First Computer Algorithm', 'Ada Lovelace', 'Recognized as the first computer programmer'],
  ['Periodic Table', 'Dmitri Mendeleev', 'Organized chemical elements by properties in 1869'],
  ['Thermometer (mercury)', 'Daniel Gabriel Fahrenheit', 'Developed the Fahrenheit temperature scale'],
  ['Stethoscope', 'Rene Laennec', 'Invented in France in 1816'],
  ['Telegraph', 'Samuel Morse', 'Co-developed Morse code'],
  ['Alternating Current (AC) Motor', 'Nikola Tesla', 'Revolutionized electrical power distribution'],
  ['DNA Double Helix Structure', 'Watson & Crick', 'Built with X-ray data from Rosalind Franklin'],
  ['Television (electronic)', 'Philo Farnsworth', 'First electronic TV demo in 1927'],
  ['Telescope (astronomical use)', 'Galileo Galilei', 'Observed Jupiter’s moons in 1610'],
  ['Microscope (compound)', 'Zacharias Janssen', 'Early optical microscope in the late 1500s'],
  ['Ballpoint Pen', 'Laszlo Biro', 'Designed quick-drying ink pen in 1938'],
  ['Safety Lift / Elevator Brake', 'Elisha Otis', 'Made skyscrapers safe and practical'],
  ['Sewing Machine (lockstitch)', 'Elias Howe', 'Patented in 1846'],
  ['Barometer', 'Evangelista Torricelli', 'Measures atmospheric pressure'],
  ['Richter Scale', 'Charles Richter', 'Measures earthquake magnitude'],
];

// 5. SI Units: [Quantity, SI Unit, Symbol]
export const SI_UNITS: [string, string, string][] = [
  ['Force', 'Newton', 'N'],
  ['Energy / Work', 'Joule', 'J'],
  ['Power', 'Watt', 'W'],
  ['Pressure', 'Pascal', 'Pa'],
  ['Electric Current', 'Ampere', 'A'],
  ['Voltage / Potential Difference', 'Volt', 'V'],
  ['Electrical Resistance', 'Ohm', 'Ω'],
  ['Electric Charge', 'Coulomb', 'C'],
  ['Frequency', 'Hertz', 'Hz'],
  ['Temperature', 'Kelvin', 'K'],
  ['Length / Distance', 'Meter', 'm'],
  ['Mass', 'Kilogram', 'kg'],
  ['Time', 'Second', 's'],
  ['Amount of Substance', 'Mole', 'mol'],
  ['Luminous Intensity', 'Candela', 'cd'],
  ['Magnetic Flux Density', 'Tesla', 'T'],
  ['Capacitance', 'Farad', 'F'],
  ['Inductance', 'Henry', 'H'],
  ['Sound Intensity Level', 'Decibel', 'dB'],
  ['Luminous Flux', 'Lumen', 'lm'],
];

// 6. Organizations & Headquarters: [Full Name / Acronym, HQ City, Purpose]
export const ORGANIZATIONS: [string, string, string][] = [
  ['SAARC', 'Kathmandu, Nepal', 'South Asian Association for Regional Cooperation'],
  ['United Nations (UN)', 'New York, USA', 'International peace and cooperation body'],
  ['WHO (World Health Organization)', 'Geneva, Switzerland', 'Global public health agency'],
  ['UNESCO', 'Paris, France', 'Education, science, and cultural heritage'],
  ['UNICEF', 'New York, USA', 'Global children’s welfare and rights'],
  ['FIFA', 'Zurich, Switzerland', 'Governing body of world football'],
  ['IOC (International Olympic Committee)', 'Lausanne, Switzerland', 'Organizes the Olympic Games'],
  ['World Bank', 'Washington, D.C., USA', 'International development finance'],
  ['IMF (International Monetary Fund)', 'Washington, D.C., USA', 'Global monetary cooperation'],
  ['WTO (World Trade Organization)', 'Geneva, Switzerland', 'Regulates international trade'],
  ['ICJ (International Court of Justice)', 'The Hague, Netherlands', 'Principal judicial organ of the UN'],
  ['ILO (International Labour Organization)', 'Geneva, Switzerland', 'Advances social and labor justice'],
  ['FAO (Food and Agriculture Organization)', 'Rome, Italy', 'Leads global efforts to defeat hunger'],
  ['Red Cross (ICRC)', 'Geneva, Switzerland', 'Humanitarian aid in conflicts'],
  ['Interpol', 'Lyon, France', 'International police cooperation'],
  ['ASEAN', 'Jakarta, Indonesia', 'Southeast Asian regional cooperation'],
  ['European Union (EU) HQ', 'Brussels, Belgium', 'Political and economic union in Europe'],
  ['WWF (World Wide Fund for Nature)', 'Gland, Switzerland', 'Global wildlife conservation'],
];

// 7. Famous Authors & Books: [Title, Author, Context]
export const BOOKS_AUTHORS: [string, string, string][] = [
  ['Muna Madan', 'Laxmi Prasad Devkota', 'Nepal’s most celebrated romantic epic poem'],
  ['Shirishko Phool', 'Parijat', 'Won the Madan Puraskar in 2022 BS'],
  ['Seto Dharti', 'Amar Neupane', 'Madan Puraskar winning Nepali novel'],
  ['Palpasa Cafe', 'Narayan Wagle', 'Acclaimed contemporary Nepali novel'],
  ['Bhanubhakta Ramayana', 'Bhanubhakta Acharya', 'First Nepali translation of the Ramayana'],
  ['Gauri', 'Madhav Prasad Ghimire', 'Famous Nepali elegiac khandakavya'],
  ['Summer Love', 'Subin Bhattarai', 'Popular modern Nepali youth novel'],
  ['Karnali Blues', 'Buddhi Sagar', 'Beloved coming-of-age story set in western Nepal'],
  ['Hamlet', 'William Shakespeare', 'Classic English tragedy'],
  ['Romeo and Juliet', 'William Shakespeare', 'Iconic Renaissance play'],
  ['Harry Potter series', 'J. K. Rowling', 'World-famous fantasy series'],
  ['Pride and Prejudice', 'Jane Austen', 'Classic 19th-century English novel'],
  ['Oliver Twist', 'Charles Dickens', 'Victorian social novel'],
  ['To Kill a Mockingbird', 'Harper Lee', 'Pulitzer Prize-winning classic'],
  ['The Diary of a Young Girl', 'Anne Frank', 'Historic World War II memoir'],
  ['1984', 'George Orwell', 'Dystopian classic novel'],
  ['The Origin of Species', 'Charles Darwin', 'Introduced natural selection'],
  ['A Brief History of Time', 'Stephen Hawking', 'Popular cosmology bestseller'],
  ['The Alchemist', 'Paulo Coelho', 'Inspirational philosophical novel'],
  ['Discovery of India', 'Jawaharlal Nehru', 'Written during imprisonment in 1942–1946'],
  ['Gitanjali', 'Rabindranath Tagore', 'Won the 1913 Nobel Prize in Literature'],
  ['Wings of Fire', 'A. P. J. Abdul Kalam', 'Autobiography of the Missile Man of India'],
  ['The Odyssey', 'Homer', 'Ancient Greek epic poem'],
  ['War and Peace', 'Leo Tolstoy', 'Epic Russian historical novel'],
  ['The Little Prince', 'Antoine de Saint-Exupery', 'Beloved illustrated novella'],
];

// 8. Famous Mountains & Peaks: [Peak, Height(m), Location]
export const MOUNTAINS: [string, string, string][] = [
  ['Mount Everest (Sagarmatha)', '8,848.86 m', 'Solukhumbu, Nepal / Tibet'],
  ['K2 (Godwin-Austen)', '8,611 m', 'Pakistan / China'],
  ['Kangchenjunga', '8,586 m', 'Taplejung, Nepal / India'],
  ['Lhotse', '8,516 m', 'Solukhumbu, Nepal'],
  ['Makalu', '8,485 m', 'Sankhuwasabha, Nepal'],
  ['Cho Oyu', '8,188 m', 'Solukhumbu, Nepal'],
  ['Dhaulagiri I', '8,167 m', 'Myagdi, Nepal'],
  ['Manaslu', '8,163 m', 'Gorkha, Nepal'],
  ['Annapurna I', '8,091 m', 'Kaski/Myagdi, Nepal'],
  ['Mount Kilimanjaro', '5,895 m', 'Tanzania (Highest in Africa)'],
  ['Mount Elbrus', '5,642 m', 'Russia (Highest in Europe)'],
  ['Denali (Mount McKinley)', '6,190 m', 'Alaska, USA (Highest in North America)'],
  ['Aconcagua', '6,961 m', 'Argentina (Highest in South America)'],
  ['Mount Fuji', '3,776 m', 'Japan'],
  ['Mount Kosciuszko', '2,228 m', 'Australia'],
];

// 9. Computer Acronyms & Full Forms: [Acronym, Full Form, Category]
export const TECH_ACRONYMS: [string, string, string][] = [
  ['CPU', 'Central Processing Unit', 'Hardware'],
  ['RAM', 'Random Access Memory', 'Memory'],
  ['ROM', 'Read Only Memory', 'Memory'],
  ['GPU', 'Graphics Processing Unit', 'Hardware'],
  ['SSD', 'Solid State Drive', 'Storage'],
  ['USB', 'Universal Serial Bus', 'Interface'],
  ['LAN', 'Local Area Network', 'Networking'],
  ['WAN', 'Wide Area Network', 'Networking'],
  ['HTTP', 'HyperText Transfer Protocol', 'Web'],
  ['HTTPS', 'HyperText Transfer Protocol Secure', 'Security'],
  ['HTML', 'HyperText Markup Language', 'Web'],
  ['CSS', 'Cascading Style Sheets', 'Web'],
  ['SQL', 'Structured Query Language', 'Database'],
  ['API', 'Application Programming Interface', 'Software'],
  ['URL', 'Uniform Resource Locator', 'Web'],
  ['IP', 'Internet Protocol', 'Networking'],
  ['DNS', 'Domain Name System', 'Networking'],
  ['PDF', 'Portable Document Format', 'Files'],
  ['PNG', 'Portable Network Graphics', 'Files'],
  ['JPEG', 'Joint Photographic Experts Group', 'Files'],
  ['OS', 'Operating System', 'Software'],
  ['GUI', 'Graphical User Interface', 'Software'],
  ['BIOS', 'Basic Input Output System', 'Firmware'],
  ['AI', 'Artificial Intelligence', 'Emerging Tech'],
  ['ML', 'Machine Learning', 'Emerging Tech'],
  ['IOT', 'Internet of Things', 'Emerging Tech'],
  ['VPN', 'Virtual Private Network', 'Security'],
  ['LCD', 'Liquid Crystal Display', 'Display'],
  ['LED', 'Light Emitting Diode', 'Display'],
  ['ASCII', 'American Standard Code for Information Interchange', 'Encoding'],
  ['ALU', 'Arithmetic Logic Unit', 'CPU'],
  ['SSID', 'Service Set Identifier', 'Wi-Fi'],
  ['OCR', 'Optical Character Recognition', 'Input'],
  ['SMTP', 'Simple Mail Transfer Protocol', 'Email'],
  ['FTP', 'File Transfer Protocol', 'Networking'],
];

// 10. Important International & Nepal Days: [Day/Date, Observance]
export const IMPORTANT_DAYS: [string, string][] = [
  ['January 1', 'New Year’s Day (Gregorian) / International Nepali Topi Day'],
  ['March 8', 'International Women’s Day'],
  ['March 22', 'World Water Day'],
  ['April 7', 'World Health Day'],
  ['April 22', 'Earth Day'],
  ['May 1', 'International Workers’ Day'],
  ['May 29', 'International Everest Day'],
  ['June 5', 'World Environment Day'],
  ['June 21', 'International Day of Yoga'],
  ['July 11', 'World Population Day'],
  ['August 12', 'International Youth Day'],
  ['September 8', 'International Literacy Day'],
  ['September 16', 'World Ozone Day'],
  ['October 16', 'World Food Day'],
  ['October 24', 'United Nations Day'],
  ['November 14', 'World Diabetes Day'],
  ['November 20', 'Universal Children’s Day'],
  ['December 1', 'World AIDS Day'],
  ['December 10', 'Human Rights Day'],
  ['Ashoj 3 (BS)', 'Constitution Day of Nepal'],
  ['Falgun 7 (BS)', 'National Democracy Day of Nepal'],
  ['Baisakh 1 (BS)', 'Nepali New Year (Bikram Sambat)'],
];

// 11. Direct Curated GK Facts (Nepal, World, Science, Sports, Space, History)
const CURATED_GK: Array<{
  q: string;
  opts: string[];
  ans: string;
  exp: string;
  diff: Difficulty;
}> = [
  { q: 'What is the national animal of Nepal?', opts: ['Cow', 'Snow Leopard', 'One-Horned Rhinoceros', 'Red Panda'], ans: 'Cow', exp: 'The cow (Gai) is constitutionally recognized as the national animal of Nepal.', diff: 'Easy' },
  { q: 'What is the national bird of Nepal?', opts: ['Himalayan Monal (Danphe)', 'Peacock', 'Sparrow', 'Eagle'], ans: 'Himalayan Monal (Danphe)', exp: 'The colorful Himalayan Monal, called Danphe in Nepali, is the national bird.', diff: 'Easy' },
  { q: 'What is the national flower of Nepal?', opts: ['Rhododendron (Lali Gurans)', 'Lotus', 'Marigold', 'Sunflower'], ans: 'Rhododendron (Lali Gurans)', exp: 'Lali Gurans blooms crimson across Nepal’s hills in spring.', diff: 'Easy' },
  { q: 'Which is the longest river flowing through Nepal?', opts: ['Karnali', 'Koshi', 'Gandaki', 'Bagmati'], ans: 'Karnali', exp: 'The Karnali River stretches about 507 km inside Nepal.', diff: 'Medium' },
  { q: 'Which is the largest lake in Nepal by surface area?', opts: ['Rara Lake', 'Phewa Lake', 'Shey Phoksundo Lake', 'Tilicho Lake'], ans: 'Rara Lake', exp: 'Rara Lake in Mugu District covers roughly 10.8 square kilometers.', diff: 'Medium' },
  { q: 'Which is the deepest lake in Nepal?', opts: ['Shey Phoksundo Lake', 'Rara Lake', 'Gosaikunda', 'Begnas Lake'], ans: 'Shey Phoksundo Lake', exp: 'Located in Dolpa District, Shey Phoksundo reaches ~145 meters deep.', diff: 'Medium' },
  { q: 'Where is Lamahi located?', opts: ['Dang District, Lumbini Province', 'Kaski District, Gandaki Province', 'Morang District, Koshi Province', 'Chitwan District, Bagmati Province'], ans: 'Dang District, Lumbini Province', exp: 'Lamahi is a vibrant municipality in the Deukhuri Valley of Dang District.', diff: 'Easy' },
  { q: 'What is the provincial capital of Lumbini Province?', opts: ['Deukhuri (Rapti)', 'Butwal', 'Nepalgunj', 'Tansen'], ans: 'Deukhuri (Rapti)', exp: 'Deukhuri Valley in Dang serves as the permanent capital of Lumbini Province.', diff: 'Medium' },
  { q: 'How many total districts are there in Nepal?', opts: ['77', '75', '72', '79'], ans: '77', exp: 'Nepal has 77 administrative districts spread across 7 provinces.', diff: 'Easy' },
  { q: 'How many provinces make up federal Nepal?', opts: ['7', '5', '6', '8'], ans: '7', exp: 'The Constitution of Nepal 2072 BS established 7 federal provinces.', diff: 'Easy' },
  { q: 'Who unified modern Nepal in the 18th century?', opts: ['King Prithvi Narayan Shah', 'King Tribhuvan', 'King Mahendra', 'Bhimsen Thapa'], ans: 'King Prithvi Narayan Shah', exp: 'Prithvi Narayan Shah began unification from Gorkha and captured Kathmandu in 1768.', diff: 'Easy' },
  { q: 'In which district is Lumbini, the birthplace of Gautam Buddha, located?', opts: ['Rupandehi', 'Kapilvastu', 'Dang', 'Nawalparasi'], ans: 'Rupandehi', exp: 'Lumbini, a UNESCO World Heritage Site, lies in Rupandehi District.', diff: 'Easy' },
  { q: 'Which is the largest ocean on Earth?', opts: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'], ans: 'Pacific Ocean', exp: 'The Pacific Ocean covers about one-third of Earth’s entire surface.', diff: 'Easy' },
  { q: 'Which is the smallest continent by land area?', opts: ['Australia', 'Europe', 'Antarctica', 'South America'], ans: 'Australia', exp: 'Australia is the smallest of the seven continents.', diff: 'Easy' },
  { q: 'Which is the largest hot desert in the world?', opts: ['Sahara Desert', 'Gobi Desert', 'Thar Desert', 'Arabian Desert'], ans: 'Sahara Desert', exp: 'The Sahara spans roughly 9.2 million sq km across North Africa.', diff: 'Easy' },
  { q: 'Which is the longest river in the world?', opts: ['Nile River', 'Amazon River', 'Yangtze River', 'Mississippi River'], ans: 'Nile River', exp: 'The Nile flows northward across northeastern Africa for about 6,650 km.', diff: 'Easy' },
  { q: 'Which planet is closest to the Sun?', opts: ['Mercury', 'Venus', 'Earth', 'Mars'], ans: 'Mercury', exp: 'Mercury orbits closest to the Sun in just 88 Earth days.', diff: 'Easy' },
  { q: 'Which planet is the hottest in our Solar System?', opts: ['Venus', 'Mercury', 'Mars', 'Jupiter'], ans: 'Venus', exp: 'Venus has a thick CO₂ atmosphere creating a runaway greenhouse effect (~465°C).', diff: 'Medium' },
  { q: 'Which planet is the largest in our Solar System?', opts: ['Jupiter', 'Saturn', 'Neptune', 'Earth'], ans: 'Jupiter', exp: 'Jupiter is a gas giant bigger than all other planets combined.', diff: 'Easy' },
  { q: 'Which galaxy contains our Solar System?', opts: ['Milky Way', 'Andromeda', 'Triangulum', 'Whirlpool'], ans: 'Milky Way', exp: 'Earth sits in the Orion arm of the barred spiral Milky Way galaxy.', diff: 'Easy' },
  { q: 'Who was the first human to step onto the Moon?', opts: ['Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'], ans: 'Neil Armstrong', exp: 'Neil Armstrong walked on the Moon during Apollo 11 on July 20, 1969.', diff: 'Easy' },
  { q: 'Who was the first Nepali woman to climb Mount Everest?', opts: ['Pasang Lhamu Sherpa', 'Bachendri Pal', 'Junko Tabei', 'Lhakpa Sherpa'], ans: 'Pasang Lhamu Sherpa', exp: 'Pasang Lhamu Sherpa summited Everest on April 22, 1993.', diff: 'Medium' },
  { q: 'Who were the first climbers verified to reach Mount Everest summit in 1953?', opts: ['Tenzing Norgay & Edmund Hillary', 'Reinhold Messner & Peter Habeler', 'George Mallory & Andrew Irvine', 'Apa Sherpa & Kami Rita'], ans: 'Tenzing Norgay & Edmund Hillary', exp: 'Tenzing Norgay Sherpa and Sir Edmund Hillary summited on May 29, 1953.', diff: 'Easy' },
  { q: 'How many bones are in a typical adult human body?', opts: ['206', '196', '216', '250'], ans: '206', exp: 'Babies are born with ~270 bones, many of which fuse into 206 by adulthood.', diff: 'Easy' },
  { q: 'Which organ pumps blood throughout the human body?', opts: ['Heart', 'Liver', 'Kidney', 'Lungs'], ans: 'Heart', exp: 'The muscular four-chambered heart circulates blood continuously.', diff: 'Easy' },
  { q: 'Which vitamin deficiency causes scurvy?', opts: ['Vitamin C', 'Vitamin A', 'Vitamin D', 'Vitamin B12'], ans: 'Vitamin C', exp: 'Vitamin C (ascorbic acid) is vital for collagen synthesis and gum health.', diff: 'Medium' },
  { q: 'Which vitamin deficiency causes night blindness?', opts: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], ans: 'Vitamin A', exp: 'Vitamin A is needed to form rhodopsin in the retina for dim-light vision.', diff: 'Medium' },
  { q: 'Which vitamin is needed for normal blood clotting?', opts: ['Vitamin K', 'Vitamin D', 'Vitamin C', 'Vitamin B1'], ans: 'Vitamin K', exp: 'Vitamin K activates proteins that help stop bleeding after cuts.', diff: 'Medium' },
  { q: 'What is the hardest naturally occurring substance on Earth?', opts: ['Diamond', 'Quartz', 'Iron', 'Granite'], ans: 'Diamond', exp: 'Diamond scores 10 on the Mohs mineral hardness scale.', diff: 'Easy' },
  { q: 'Which gas makes up approximately 78% of Earth’s atmosphere?', opts: ['Nitrogen', 'Oxygen', 'Carbon Dioxide', 'Argon'], ans: 'Nitrogen', exp: 'Dry air contains ~78% nitrogen, ~21% oxygen, and ~1% other gases.', diff: 'Easy' },
  { q: 'Which metal is liquid at room temperature?', opts: ['Mercury', 'Lead', 'Iron', 'Copper'], ans: 'Mercury', exp: 'Mercury remains liquid down to -38.8°C.', diff: 'Easy' },
  { q: 'How many players are on a standard football (soccer) team on the pitch?', opts: ['11', '9', '10', '12'], ans: '11', exp: 'Each team fields 10 outfield players plus 1 goalkeeper.', diff: 'Easy' },
  { q: 'Which country won the first FIFA World Cup in 1930?', opts: ['Uruguay', 'Brazil', 'Argentina', 'Italy'], ans: 'Uruguay', exp: 'Uruguay both hosted and won the inaugural 1930 FIFA World Cup.', diff: 'Hard' },
  { q: 'What is the national sport of Nepal (declared in 2017)?', opts: ['Volleyball', 'Dandi Biyo', 'Cricket', 'Football'], ans: 'Volleyball', exp: 'Nepal officially declared volleyball its national game in May 2017.', diff: 'Medium' },
  { q: 'How many rings appear on the Olympic flag?', opts: ['5', '4', '6', '7'], ans: '5', exp: 'Five interlocking rings represent the five inhabited continents.', diff: 'Easy' },
  { q: 'Which famous stadium is Nepal’s primary international football arena?', opts: ['Dasharath Rangasala', 'TU Cricket Ground', 'Pokhara Rangasala', 'Biratnagar Stadium'], ans: 'Dasharath Rangasala', exp: 'Dasharath Rangasala is located in Tripureshwor, Kathmandu.', diff: 'Easy' },
  { q: 'Which country is known as the Land of the Rising Sun?', opts: ['Japan', 'China', 'Thailand', 'South Korea'], ans: 'Japan', exp: 'Japan’s name Nihon/Nippon literally means “origin of the sun”.', diff: 'Easy' },
  { q: 'Which country gifted the Statue of Liberty to the United States?', opts: ['France', 'United Kingdom', 'Germany', 'Spain'], ans: 'France', exp: 'France gifted the statue in 1886 celebrating liberty and friendship.', diff: 'Medium' },
  { q: 'What is the approximate speed of light in vacuum?', opts: ['300,000 km/s', '150,000 km/s', '340 m/s', '1,000 km/s'], ans: '300,000 km/s', exp: 'Light travels at 299,792 km per second in free space.', diff: 'Medium' },
  { q: 'Which famous Nepali poet is honored as "Mahakavi"?', opts: ['Laxmi Prasad Devkota', 'Bhanubhakta Acharya', 'Lekhnath Paudyal', 'Siddhicharan Shrestha'], ans: 'Laxmi Prasad Devkota', exp: 'Devkota wrote Shakuntala, Sulochana, and Muna Madan.', diff: 'Easy' },
  { q: 'Which famous Nepali poet is honored as "Aadikavi"?', opts: ['Bhanubhakta Acharya', 'Laxmi Prasad Devkota', 'Madhav Prasad Ghimire', 'Moti Ram Bhatta'], ans: 'Bhanubhakta Acharya', exp: 'Bhanubhakta translated the Ramayana into everyday Nepali.', diff: 'Easy' },
  { q: 'Which famous Nepali poet is honored as "Kavi Shiromani"?', opts: ['Lekhnath Paudyal', 'Gopal Prasad Rimal', 'Bhupi Sherchan', 'Balkrishna Sama'], ans: 'Lekhnath Paudyal', exp: 'Lekhnath Paudyal earned the title Kavi Shiromani for classical verse.', diff: 'Medium' },
  { q: 'Who was the architect-artist from Nepal famous in China during the Yuan dynasty?', opts: ['Araniko', 'Prithvi Narayan Shah', 'Siddhartha Gautam', 'Bhrikuti'], ans: 'Araniko', exp: 'Araniko built the iconic White Stupa in Beijing in the 13th century.', diff: 'Medium' },
  { q: 'Which historic temple in Gorkha is reached by Nepal’s first cable car?', opts: ['Manakamana Temple', 'Pashupatinath Temple', 'Muktinath Temple', 'Pathibhara Temple'], ans: 'Manakamana Temple', exp: 'The Manakamana Cable Car began operating from Kurintar in 1998.', diff: 'Easy' },
  { q: 'Which national park in Nepal is famous for One-Horned Rhinoceroses?', opts: ['Chitwan National Park', 'Sagarmatha National Park', 'Langtang National Park', 'Rara National Park'], ans: 'Chitwan National Park', exp: 'Established in 1973, Chitwan is Nepal’s first national park and a UNESCO site.', diff: 'Easy' },
  { q: 'Which is the only country in the world with a non-rectangular national flag?', opts: ['Nepal', 'Bhutan', 'Switzerland', 'Vatican City'], ans: 'Nepal', exp: 'Nepal’s double-pennant flag consists of two joined crimson triangles.', diff: 'Easy' },
  { q: 'What is the freezing point of water on the Fahrenheit scale?', opts: ['32°F', '0°F', '100°F', '212°F'], ans: '32°F', exp: 'Water freezes at 0°C = 32°F and boils at 100°C = 212°F.', diff: 'Easy' },
  { q: 'Which continent has the largest number of countries?', opts: ['Africa', 'Asia', 'Europe', 'South America'], ans: 'Africa', exp: 'Africa has 54 sovereign recognized nations.', diff: 'Medium' },
  { q: 'What is the chemical formula of table salt?', opts: ['NaCl', 'H₂O', 'CO₂', 'CaCO₃'], ans: 'NaCl', exp: 'Sodium chloride (NaCl) forms ionic crystals used worldwide in food.', diff: 'Easy' },
  { q: 'Which part of a plant conducts water upward from roots to leaves?', opts: ['Xylem', 'Phloem', 'Stomata', 'Anther'], ans: 'Xylem', exp: 'Xylem vessels transport water and dissolved minerals upward.', diff: 'Medium' },
  { q: 'What is the largest mammal on Earth?', opts: ['Blue Whale', 'African Elephant', 'Giraffe', 'Polar Bear'], ans: 'Blue Whale', exp: 'Blue whales can grow up to 30 meters long and weigh over 150 metric tons.', diff: 'Easy' },
  { q: 'Which gas is essential for human respiration and burning?', opts: ['Oxygen', 'Nitrogen', 'Helium', 'Neon'], ans: 'Oxygen', exp: 'Oxygen fuels cellular respiration inside mitochondria and supports combustion.', diff: 'Easy' },
  { q: 'Which instrument measures earthquakes?', opts: ['Seismograph', 'Barometer', 'Thermometer', 'Ammeter'], ans: 'Seismograph', exp: 'Seismographs detect and record seismic waves traveling through Earth.', diff: 'Easy' },
  { q: 'Which instrument measures electric current in a circuit?', opts: ['Ammeter', 'Voltmeter', 'Hygrometer', 'Anemometer'], ans: 'Ammeter', exp: 'An ammeter is always connected in series to measure amperes.', diff: 'Medium' },
  { q: 'Which instrument measures wind speed?', opts: ['Anemometer', 'Barometer', 'Hydrometer', 'Odometer'], ans: 'Anemometer', exp: 'Anemometers often use spinning cups to measure airflow speed.', diff: 'Medium' },
  { q: 'Who wrote the Constitution of India’s drafting committee chair role?', opts: ['Dr. B. R. Ambedkar', 'Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Patel'], ans: 'Dr. B. R. Ambedkar', exp: 'Dr. Ambedkar chaired the Drafting Committee of the Indian Constitution.', diff: 'Medium' },
  { q: 'Which year (AD) did Nepal become a Federal Democratic Republic?', opts: ['2008', '1990', '2001', '2015'], ans: '2008', exp: 'Nepal’s Constituent Assembly declared the republic on May 28, 2008.', diff: 'Medium' },
  { q: 'How many bytes equal 1 Kilobyte in binary computing (KiB)?', opts: ['1,024', '1,000', '512', '2,048'], ans: '1,024', exp: '1 KiB = 2¹⁰ = 1,024 bytes.', diff: 'Easy' },
  { q: 'Which programming language is primarily used to style web pages?', opts: ['CSS', 'HTML', 'Python', 'SQL'], ans: 'CSS', exp: 'Cascading Style Sheets control layout, colors, and typography on the web.', diff: 'Easy' },
  { q: 'Which planet is famous for its prominent icy ring system?', opts: ['Saturn', 'Mars', 'Venus', 'Mercury'], ans: 'Saturn', exp: 'Saturn’s bright rings consist mostly of ice and rocky particles.', diff: 'Easy' },
];

let cachedGkBank: QuizQuestion[] | null = null;

/**
 * Generates and caches 1,000+ distinct, factually accurate offline GK questions
 * covering Nepal districts, capitals, currencies, elements, inventions, SI units,
 * organizations, books, mountains, tech acronyms, days, and curated GK facts.
 */
export function getGkQuestionBank(): QuizQuestion[] {
  if (cachedGkBank) return cachedGkBank;

  const list: QuizQuestion[] = [];
  const allDistrictNames = NEPAL_DISTRICTS.map((d) => d[0]);
  const allHQNames = Array.from(new Set(NEPAL_DISTRICTS.map((d) => d[1])));
  const allProvinces = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'];

  // Nepal Districts: HQ + Province + Reverse (77 * 3 = 231 Qs)
  NEPAL_DISTRICTS.forEach(([district, hq, province], i) => {
    list.push({
      id: `gk-np-hq-${i}`,
      question: `What is the district headquarters of ${district} District, Nepal?`,
      type: 'MCQ',
      options: pickDistractors(allHQNames, hq, i + 11),
      correctAnswer: hq,
      explanation: `${hq} is the administrative headquarters of ${district} District in ${province} Province.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Nepal Districts',
      difficulty: 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-np-prov-${i}`,
      question: `In which province of Nepal is ${district} District located?`,
      type: 'MCQ',
      options: pickDistractors(allProvinces, province, i + 23),
      correctAnswer: province,
      explanation: `${district} District belongs to ${province} Province.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Nepal Provinces',
      difficulty: 'Easy',
      language: 'English',
    });

    list.push({
      id: `gk-np-rev-${i}`,
      question: `${hq} is the district headquarters of which district in Nepal?`,
      type: 'MCQ',
      options: pickDistractors(allDistrictNames, district, i + 37),
      correctAnswer: district,
      explanation: `${hq} serves as the headquarters of ${district} District.`,
      classRange: [6, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Nepal Districts',
      difficulty: 'Hard',
      language: 'English',
    });
  });

  // World Capitals & Currencies (80 * 3 = 240 Qs)
  const allCountries = WORLD_COUNTRIES.map((c) => c[0]);
  const allCapitals = WORLD_COUNTRIES.map((c) => c[1]);
  const allCurrencies = Array.from(new Set(WORLD_COUNTRIES.map((c) => c[2])));

  WORLD_COUNTRIES.forEach(([country, capital, currency], i) => {
    list.push({
      id: `gk-cap-${i}`,
      question: `What is the capital city of ${country}?`,
      type: 'MCQ',
      options: pickDistractors(allCapitals, capital, i + 5),
      correctAnswer: capital,
      explanation: `${capital} is the official capital of ${country}.`,
      classRange: [1, 12],
      subject: 'General Knowledge (GK)',
      topic: 'World Capitals',
      difficulty: i < 30 ? 'Easy' : i < 60 ? 'Medium' : 'Hard',
      language: 'English',
    });

    list.push({
      id: `gk-cap-rev-${i}`,
      question: `${capital} is the capital city of which country?`,
      type: 'MCQ',
      options: pickDistractors(allCountries, country, i + 19),
      correctAnswer: country,
      explanation: `${capital} is the capital of ${country}.`,
      classRange: [3, 12],
      subject: 'General Knowledge (GK)',
      topic: 'World Capitals',
      difficulty: i < 30 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-curr-${i}`,
      question: `What is the official currency used in ${country}?`,
      type: 'MCQ',
      options: pickDistractors(allCurrencies, currency, i + 41),
      correctAnswer: currency,
      explanation: `The ${currency} is the official currency of ${country}.`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'World Currencies',
      difficulty: i < 25 ? 'Easy' : 'Hard',
      language: 'English',
    });
  });

  // Chemical Elements: Symbol, Name, Atomic Number (40 * 3 = 120 Qs)
  const allElNames = ELEMENTS.map((e) => e[0]);
  const allElSyms = ELEMENTS.map((e) => e[1]);
  const allAtomicNums = ELEMENTS.map((e) => String(e[2]));

  ELEMENTS.forEach(([name, sym, num, cat], i) => {
    list.push({
      id: `gk-el-sym-${i}`,
      question: `What is the chemical symbol for the element ${name}?`,
      type: 'MCQ',
      options: pickDistractors(allElSyms, sym, i + 7),
      correctAnswer: sym,
      explanation: `${name} (${cat}) has atomic number ${num} and chemical symbol ${sym}.`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Chemistry GK',
      difficulty: i < 20 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-el-name-${i}`,
      question: `Which chemical element is represented by the symbol "${sym}"?`,
      type: 'MCQ',
      options: pickDistractors(allElNames, name, i + 29),
      correctAnswer: name,
      explanation: `The symbol "${sym}" represents ${name} (Atomic number ${num}).`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Chemistry GK',
      difficulty: i < 20 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-el-num-${i}`,
      question: `What is the atomic number of ${name} (${sym})?`,
      type: 'MCQ',
      options: pickDistractors(allAtomicNums, String(num), i + 53),
      correctAnswer: String(num),
      explanation: `${name} has ${num} protons in its nucleus, giving it atomic number ${num}.`,
      classRange: [7, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Chemistry GK',
      difficulty: 'Hard',
      language: 'English',
    });
  });

  // Inventions & Discoveries (30 * 2 = 60 Qs)
  const allInventors = INVENTIONS.map((v) => v[1]);
  const allInventionNames = INVENTIONS.map((v) => v[0]);

  INVENTIONS.forEach(([item, inventor, note], i) => {
    list.push({
      id: `gk-inv-who-${i}`,
      question: `Who is credited with inventing or discovering the ${item}?`,
      type: 'MCQ',
      options: pickDistractors(allInventors, inventor, i + 13),
      correctAnswer: inventor,
      explanation: `${inventor} — ${note}.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Inventions',
      difficulty: i < 15 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-inv-what-${i}`,
      question: `${inventor} is famous for inventing or discovering which of the following?`,
      type: 'MCQ',
      options: pickDistractors(allInventionNames, item, i + 31),
      correctAnswer: item,
      explanation: `${inventor} is credited with ${item} (${note}).`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Inventions',
      difficulty: 'Medium',
      language: 'English',
    });
  });

  // SI Units (20 * 3 = 60 Qs)
  const allUnits = SI_UNITS.map((u) => u[1]);
  const allQuantities = SI_UNITS.map((u) => u[0]);
  const allUnitSyms = SI_UNITS.map((u) => u[2]);

  SI_UNITS.forEach(([qty, unit, sym], i) => {
    list.push({
      id: `gk-si-u-${i}`,
      question: `What is the SI unit of ${qty}?`,
      type: 'MCQ',
      options: pickDistractors(allUnits, unit, i + 9),
      correctAnswer: unit,
      explanation: `The SI unit of ${qty} is the ${unit} (${sym}).`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Physics Units',
      difficulty: i < 10 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-si-q-${i}`,
      question: `The unit "${unit}" (${sym}) is used to measure which physical quantity?`,
      type: 'MCQ',
      options: pickDistractors(allQuantities, qty, i + 17),
      correctAnswer: qty,
      explanation: `${unit} measures ${qty}.`,
      classRange: [6, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Physics Units',
      difficulty: 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-si-s-${i}`,
      question: `What is the standard symbol for the SI unit ${unit}?`,
      type: 'MCQ',
      options: pickDistractors(allUnitSyms, sym, i + 43),
      correctAnswer: sym,
      explanation: `${unit} (for ${qty}) uses the symbol ${sym}.`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Physics Units',
      difficulty: 'Easy',
      language: 'English',
    });
  });

  // Organizations (18 * 2 = 36 Qs)
  const allOrgHQs = Array.from(new Set(ORGANIZATIONS.map((o) => o[1])));
  const allOrgNames = ORGANIZATIONS.map((o) => o[0]);

  ORGANIZATIONS.forEach(([org, hq, purpose], i) => {
    list.push({
      id: `gk-org-hq-${i}`,
      question: `Where is the headquarters of ${org} located?`,
      type: 'MCQ',
      options: pickDistractors(allOrgHQs, hq, i + 15),
      correctAnswer: hq,
      explanation: `${org} (${purpose}) is headquartered in ${hq}.`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'World Organizations',
      difficulty: 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-org-tf-${i}`,
      question: `The headquarters of ${org} is located in ${i % 2 === 0 ? hq : allOrgHQs[(i + 3) % allOrgHQs.length]}.`,
      type: 'True/False',
      options: ['True', 'False'],
      correctAnswer: i % 2 === 0 ? 'True' : 'False',
      explanation: `${org} is headquartered in ${hq}.`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'World Organizations',
      difficulty: 'Easy',
      language: 'English',
    });
  });

  // Books & Authors (25 * 2 = 50 Qs)
  const allAuthors = Array.from(new Set(BOOKS_AUTHORS.map((b) => b[1])));
  const allBooks = BOOKS_AUTHORS.map((b) => b[0]);

  BOOKS_AUTHORS.forEach(([book, author, context], i) => {
    list.push({
      id: `gk-book-who-${i}`,
      question: `Who wrote the famous book "${book}"?`,
      type: 'MCQ',
      options: pickDistractors(allAuthors, author, i + 21),
      correctAnswer: author,
      explanation: `"${book}" was written by ${author} — ${context}.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Books & Authors',
      difficulty: i < 12 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-book-what-${i}`,
      question: `Which of these works was authored by ${author}?`,
      type: 'MCQ',
      options: pickDistractors(allBooks, book, i + 39),
      correctAnswer: book,
      explanation: `${author} wrote "${book}" (${context}).`,
      classRange: [5, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Books & Authors',
      difficulty: 'Medium',
      language: 'English',
    });
  });

  // Mountains (15 * 2 = 30 Qs)
  const allHeights = MOUNTAINS.map((m) => m[1]);
  const allLocations = Array.from(new Set(MOUNTAINS.map((m) => m[2])));

  MOUNTAINS.forEach(([peak, height, loc], i) => {
    list.push({
      id: `gk-mtn-h-${i}`,
      question: `What is the elevation of ${peak}?`,
      type: 'MCQ',
      options: pickDistractors(allHeights, height, i + 17),
      correctAnswer: height,
      explanation: `${peak} stands at ${height} in ${loc}.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Mountains',
      difficulty: 'Hard',
      language: 'English',
    });

    list.push({
      id: `gk-mtn-loc-${i}`,
      question: `Where is ${peak} located?`,
      type: 'MCQ',
      options: pickDistractors(allLocations, loc, i + 33),
      correctAnswer: loc,
      explanation: `${peak} (${height}) is located in ${loc}.`,
      classRange: [3, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Mountains',
      difficulty: 'Easy',
      language: 'English',
    });
  });

  // Tech Acronyms (35 * 2 = 70 Qs)
  const allFullForms = TECH_ACRONYMS.map((t) => t[1]);
  const allAcros = TECH_ACRONYMS.map((t) => t[0]);

  TECH_ACRONYMS.forEach(([acr, full, cat], i) => {
    list.push({
      id: `gk-tech-full-${i}`,
      question: `In computing, what does "${acr}" stand for?`,
      type: 'MCQ',
      options: pickDistractors(allFullForms, full, i + 27),
      correctAnswer: full,
      explanation: `${acr} stands for ${full} (${cat}).`,
      classRange: [3, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Tech & Computing GK',
      difficulty: i < 15 ? 'Easy' : 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-tech-acr-${i}`,
      question: `Which acronym stands for "${full}"?`,
      type: 'MCQ',
      options: pickDistractors(allAcros, acr, i + 45),
      correctAnswer: acr,
      explanation: `"${full}" is abbreviated as ${acr}.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Tech & Computing GK',
      difficulty: 'Easy',
      language: 'English',
    });
  });

  // Important Days (22 * 2 = 44 Qs)
  const allDayLabels = IMPORTANT_DAYS.map((d) => d[1]);
  const allDates = IMPORTANT_DAYS.map((d) => d[0]);

  IMPORTANT_DAYS.forEach(([date, event], i) => {
    list.push({
      id: `gk-day-when-${i}`,
      question: `When is ${event} observed?`,
      type: 'MCQ',
      options: pickDistractors(allDates, date, i + 11),
      correctAnswer: date,
      explanation: `${event} is celebrated every year on ${date}.`,
      classRange: [3, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Important Days',
      difficulty: 'Medium',
      language: 'English',
    });

    list.push({
      id: `gk-day-what-${i}`,
      question: `Which important observance falls on ${date}?`,
      type: 'MCQ',
      options: pickDistractors(allDayLabels, event, i + 25),
      correctAnswer: event,
      explanation: `${date} marks ${event}.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Important Days',
      difficulty: 'Medium',
      language: 'English',
    });
  });

  // Fill in the Blanks from Nepal & World Capitals + Elements (80 Qs)
  WORLD_COUNTRIES.slice(0, 40).forEach(([country, capital], i) => {
    list.push({
      id: `gk-fib-cap-${i}`,
      question: `The capital city of ${country} is ____.`,
      type: 'Fill in the Blanks',
      correctAnswer: capital,
      explanation: `${capital} is the capital of ${country}.`,
      classRange: [2, 12],
      subject: 'General Knowledge (GK)',
      topic: 'World Capitals',
      difficulty: i < 20 ? 'Easy' : 'Medium',
      language: 'English',
    });
  });

  // True/False Nepal Districts quick check (40 Qs)
  NEPAL_DISTRICTS.slice(0, 40).forEach(([district, hq, province], i) => {
    const isTrue = i % 2 === 0;
    const shownProv = isTrue ? province : allProvinces[(allProvinces.indexOf(province) + 2) % allProvinces.length];
    list.push({
      id: `gk-tf-np-${i}`,
      question: `${district} District (HQ: ${hq}) is located in ${shownProv} Province.`,
      type: 'True/False',
      options: ['True', 'False'],
      correctAnswer: isTrue ? 'True' : 'False',
      explanation: `${district} District is located in ${province} Province.`,
      classRange: [4, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Nepal Districts',
      difficulty: 'Easy',
      language: 'English',
    });
  });

  // Direct Curated GK (60 Qs)
  CURATED_GK.forEach((item, i) => {
    list.push({
      id: `gk-curated-${i}`,
      question: item.q,
      type: 'MCQ',
      options: item.opts,
      correctAnswer: item.ans,
      explanation: item.exp,
      classRange: [1, 12],
      subject: 'General Knowledge (GK)',
      topic: 'Nepal & World GK',
      difficulty: item.diff,
      language: 'English',
    });
  });

  const deduped: QuizQuestion[] = [];
  const seenQ = new Set<string>();
  for (const item of list) {
    const key = item.question.trim().toLowerCase();
    if (seenQ.has(key)) continue;
    seenQ.add(key);
    deduped.push(item);
  }
  cachedGkBank = deduped;
  return deduped;
}
