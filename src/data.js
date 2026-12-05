
export const C = {
  primary: '#1D4ED8',
  bg: '#F8F9FF',
  surf: '#EAEFFB',
  container: '#C9D8FF',
  text: '#0B1F5C',
  sub: '#44507A',
  outline: '#73799A',

  white: '#FFFFFF',
  light: '#EFF6FF',
  success: '#16A34A',
  danger: '#EF4444',
  border: '#E2E8F0',
};


export const cats = [
  // Six featured categories
  'Programming',
  'Database',
  'AI & ML',
  'Web Dev',
  'Mobile Development',
  'Cybersecurity',

  // Additional categories
  'Software Eng.',
  'Cloud',
  'Networking',
  'Operating Systems',
  'Data Science',
  'DevOps & Tools',
  'Computer Architecture',
  'Algorithms & Data Structures',
  'UI/UX & Design',
];

export const catIcons = [
  'code-slash',
  'server',
  'hardware-chip',
  'globe-outline',
  'phone-portrait-outline',
  'shield-outline',
  'settings-outline',
  'cloud-outline',
  'git-network',
  'desktop-outline',
  'analytics-outline',
  'git-branch-outline',
  'desktop-outline',
  'git-merge-outline',
  'color-palette-outline',
];

// Trilingual terminology data.
//
// name   = English technical term
// full   = Full name or short description
// cat    = Category
// def    = English definition
// simple = Beginner-friendly explanation
// km     = Khmer translation
// fr     = French translation
//
// The original fields are preserved for compatibility.

const T = (
  id,
  name,
  full,
  cat,
  def,
  simple,
  km = '',
  fr = '',
  example = '',
  related = [],
  kmDef = '',
  frDef = ''
) => ({
  id,
  name,
  full,
  cat,
  def,
  simple,
  km,
  fr,
  example,
  related,
  kmDef,
  frDef,
});

export const terms = [
  T(
    'api',
    'API',
    'Application Programming Interface',
    'Programming',
    'A set of rules that allows software applications to communicate with each other.',
    'Like a waiter who takes your order to the kitchen and brings the result back.',
    'ចំណុចប្រទាក់សរសេរកម្មវិធី',
    'Interface de programmation d’application',
    'A weather app uses an API to request weather information from a server.',
    ['rest', 'json', 'http'],
    'API ជាសំណុំវិធានដែលអនុញ្ញាតឱ្យកម្មវិធីផ្សេងៗទាក់ទង និងផ្លាស់ប្តូរទិន្នន័យគ្នាបាន។',
    'Une API permet à différentes applications de communiquer entre elles.'
  ),

  T(
    'db',
    'Database',
    'Organized Collection of Data',
    'Database',
    'An organized collection of data that can be stored, accessed, and managed electronically.',
    'Like a digital filing cabinet that helps you find information quickly.',
    'មូលដ្ឋានទិន្នន័យ',
    'Base de données',
    'A school uses a database to store student information.',
    ['sql', 'mysql'],
    'មូលដ្ឋានទិន្នន័យជាកន្លែងរក្សាទុក និងរៀបចំទិន្នន័យ ដើម្បីងាយស្រួលស្វែងរក និងគ្រប់គ្រង។',
    'Une base de données permet de stocker et d’organiser des informations.'
  ),

  T(
    'cloud',
    'Cloud Computing',
    'Computing over the Internet',
    'Cloud',
    'Using remote servers over the internet to store data and run applications.',
    'Like renting storage and computing power instead of owning your own server.',
    'ការគណនាតាមពពក',
    'Informatique en nuage',
    'Google Drive stores files using cloud infrastructure.',
    ['docker', 'server'],
    'ការគណនាតាមពពកជាការប្រើប្រាស់ម៉ាស៊ីនមេតាមអ៊ីនធឺណិត សម្រាប់រក្សាទុកទិន្នន័យ និងដំណើរការកម្មវិធី។',
    'L’informatique en nuage permet d’utiliser des serveurs distants via Internet.'
  ),

  T(
    'enc',
    'Encryption',
    'Data Protection Technique',
    'Security',
    'The process of converting readable information into encoded data to protect it.',
    'Like locking a message in a box that requires a special key.',
    'ការអ៊ិនគ្រីប',
    'Chiffrement',
    'Messaging applications can encrypt messages to protect conversations.',
    ['fw', 'cyber'],
    'ការអ៊ិនគ្រីបជាវិធីបម្លែងទិន្នន័យឱ្យទៅជាទម្រង់ដែលមិនអាចអានបានដោយគ្មានសោត្រឹមត្រូវ។',
    'Le chiffrement transforme les données pour empêcher leur lecture sans la clé appropriée.'
  ),

  T(
    'nn',
    'Neural Network',
    'Artificial Neural Network',
    'AI & ML',
    'A machine learning model made of connected processing units that learn patterns from data.',
    'Like a group of small decision makers learning from examples.',
    'បណ្តាញណឺរ៉ូន',
    'Réseau de neurones',
    'Neural networks can help recognize objects in photographs.',
    ['ml', 'ai'],
    'បណ្តាញណឺរ៉ូនជាគំរូ Machine Learning ដែលរៀនស្គាល់លំនាំពីទិន្នន័យ។',
    'Un réseau de neurones est un modèle qui apprend des motifs à partir de données.'
  ),

  T(
    'rest',
    'REST',
    'Representational State Transfer',
    'Web Dev',
    'An architectural style for designing networked applications and web APIs.',
    'Like a structured way for an app to request information from a server.',
    'រចនាប័ទ្ម REST',
    'Transfert d’état représentationnel',
    'A mobile app can use a REST API to retrieve a list of technical terms.',
    ['api', 'http', 'json'],
    'REST ជារចនាប័ទ្មសម្រាប់បង្កើតសេវាកម្ម Web API។',
    'REST est un style architectural utilisé pour concevoir des API Web.'
  ),

  T(
    'docker',
    'Docker',
    'Container Platform',
    'Cloud',
    'A platform for building, packaging, and running applications in containers.',
    'Like putting an application and its required tools into one portable box.',
    'ដុកឃ័រ',
    'Docker',
    'A developer uses Docker to run a backend application consistently.',
    ['cloud', 'server'],
    'Docker ជាវេទិកាសម្រាប់ដាក់កម្មវិធី និងអ្វីៗដែលវាត្រូវការទៅក្នុង Container។',
    'Docker permet de créer et d’exécuter des applications dans des conteneurs.'
  ),

  T(
    'sql',
    'SQL',
    'Structured Query Language',
    'Database',
    'A language used to query and manage data in relational databases.',
    'Like asking a database specific questions to find the information you need.',
    'ភាសាសំណួរមានរចនាសម្ព័ន្ធ',
    'Langage de requête structuré',
    'SELECT * FROM students;',
    ['db', 'mysql'],
    'SQL ជាភាសាដែលប្រើសម្រាប់ស្វែងរក បន្ថែម កែប្រែ និងគ្រប់គ្រងទិន្នន័យក្នុងមូលដ្ឋានទិន្នន័យ។',
    'SQL est un langage utilisé pour interroger et gérer les bases de données relationnelles.'
  ),

  T(
    'fw',
    'Firewall',
    'Network Security System',
    'Networking',
    'A security system that monitors and controls network traffic based on rules.',
    'Like a security guard checking who is allowed to enter.',
    'ជញ្ជាំងភ្លើង',
    'Pare-feu',
    'A firewall can block unauthorized connections to a server.',
    ['enc', 'cyber'],
    'Firewall ជាប្រព័ន្ធសុវត្ថិភាពដែលត្រួតពិនិត្យ និងគ្រប់គ្រងចរាចរណ៍បណ្តាញ។',
    'Un pare-feu contrôle le trafic réseau selon des règles de sécurité.'
  ),

  T(
    'git',
    'Git',
    'Version Control System',
    'Software Eng.',
    'A version control system that tracks changes to files and source code.',
    'Like keeping a history of your project so you can return to earlier versions.',
    'ហ្គីត',
    'Git',
    'Developers use Git to track changes while working together.',
    ['github'],
    'Git ជាប្រព័ន្ធគ្រប់គ្រងកំណែដែលកត់ត្រាការផ្លាស់ប្តូរឯកសារ និងកូដ។',
    'Git est un système de gestion de versions qui suit les modifications des fichiers.'
  ),

  T(
    'html',
    'HTML',
    'HyperText Markup Language',
    'Web Dev',
    'A markup language used to structure content on web pages.',
    'Like the skeleton of a website.',
    'ភាសាសម្គាល់អត្ថបទតំណខ្ពស់',
    'Langage de balisage hypertexte',
    'HTML defines headings, paragraphs, images, and links on a webpage.',
    ['css', 'js'],
    'HTML ជាភាសាសម្គាល់សម្រាប់រៀបចំរចនាសម្ព័ន្ធមាតិកានៅលើគេហទំព័រ។',
    'HTML sert à structurer le contenu des pages Web.'
  ),

  T(
    'css',
    'CSS',
    'Cascading Style Sheets',
    'Web Dev',
    'A stylesheet language used to control the appearance of web pages.',
    'Like choosing the colors, spacing, and clothes for a website.',
    'ភាសាកំណត់រចនាប័ទ្ម CSS',
    'Feuilles de style en cascade',
    'CSS can change a button’s color and size.',
    ['html', 'js'],
    'CSS ប្រើសម្រាប់កំណត់ពណ៌ ទំហំ គម្លាត និងរូបរាងរបស់គេហទំព័រ។',
    'CSS permet de définir la présentation visuelle des pages Web.'
  ),

  T(
    'js',
    'JavaScript',
    'Programming Language',
    'Programming',
    'A programming language commonly used to create interactive websites and applications.',
    'Like the brain that makes buttons and website features respond.',
    'ចាវ៉ាស្គ្រីប',
    'JavaScript',
    'JavaScript can update content when a user clicks a button.',
    ['html', 'css', 'react'],
    'JavaScript ជាភាសាសរសេរកម្មវិធីដែលប្រើសម្រាប់បង្កើតមុខងារអន្តរកម្មលើគេហទំព័រ។',
    'JavaScript est un langage utilisé pour créer des pages Web interactives.'
  ),

  T(
    'react',
    'React',
    'JavaScript UI Library',
    'Web Dev',
    'A JavaScript library for building user interfaces using reusable components.',
    'Like building a website using small reusable blocks.',
    'រីអាក់',
    'React',
    'React components can be reused across different pages.',
    ['js', 'html'],
    'React ជាបណ្ណាល័យ JavaScript សម្រាប់បង្កើតផ្ទាំងប្រើប្រាស់ដោយប្រើ Component។',
    'React est une bibliothèque JavaScript pour créer des interfaces utilisateur.'
  ),

  T(
    'ai',
    'Artificial Intelligence',
    'AI',
    'AI & ML',
    'Technology that enables computers to perform tasks associated with human intelligence.',
    'Like teaching computers to recognize patterns and make useful predictions.',
    'បញ្ញាសិប្បនិម្មិត',
    'Intelligence artificielle',
    'AI can help classify images or understand text.',
    ['ml', 'nn'],
    'បញ្ញាសិប្បនិម្មិតជាបច្ចេកវិទ្យាដែលអាចឱ្យកុំព្យូទ័រអនុវត្តកិច្ចការដែលត្រូវការសមត្ថភាពឆ្លាតវៃ។',
    'L’intelligence artificielle permet aux machines d’effectuer certaines tâches intelligentes.'
  ),

  T(
    'ml',
    'Machine Learning',
    'ML',
    'AI & ML',
    'A field of AI in which systems learn patterns from data.',
    'Like learning to identify cats by looking at many examples.',
    'ការរៀនរបស់ម៉ាស៊ីន',
    'Apprentissage automatique',
    'A spam filter can learn to recognize unwanted emails.',
    ['ai', 'nn'],
    'Machine Learning ជាផ្នែកមួយនៃ AI ដែលអនុញ្ញាតឱ្យប្រព័ន្ធរៀនពីទិន្នន័យ។',
    'L’apprentissage automatique permet aux systèmes d’apprendre à partir de données.'
  ),

  T(
    'json',
    'JSON',
    'JavaScript Object Notation',
    'Programming',
    'A lightweight text format for storing and exchanging structured data.',
    'Like a simple labeled box for sending information between applications.',
    'ទម្រង់ទិន្នន័យ JSON',
    'Notation objet JavaScript',
    '{"name":"TechLex","language":"English"}',
    ['api', 'rest'],
    'JSON ជាទម្រង់អត្ថបទសម្រាប់រក្សាទុក និងផ្លាស់ប្តូរទិន្នន័យដែលមានរចនាសម្ព័ន្ធ។',
    'JSON est un format texte léger pour échanger des données structurées.'
  ),

  T(
    'http',
    'HTTP',
    'Hypertext Transfer Protocol',
    'Networking',
    'A protocol used to transfer requests and responses between web clients and servers.',
    'Like a set of communication rules between a browser and a website.',
    'ពិធីការផ្ទេរអត្ថបទតំណខ្ពស់',
    'Protocole de transfert hypertexte',
    'A browser sends an HTTP request to load a webpage.',
    ['api', 'rest'],
    'HTTP ជាពិធីការសម្រាប់ការទាក់ទងរវាង Client និង Server នៅលើ Web។',
    'HTTP est un protocole de communication entre clients et serveurs Web.'
  ),

  T(
    'server',
    'Server',
    'Computer or Software Providing Services',
    'Networking',
    'A computer or program that provides data or services to other devices.',
    'Like a kitchen that prepares information when an app requests it.',
    'ម៉ាស៊ីនមេ',
    'Serveur',
    'A server sends dictionary results to a mobile application.',
    ['api', 'cloud'],
    'ម៉ាស៊ីនមេជាកុំព្យូទ័រ ឬកម្មវិធីដែលផ្តល់ទិន្នន័យ និងសេវាកម្មទៅឧបករណ៍ផ្សេងៗ។',
    'Un serveur fournit des données ou des services à d’autres appareils.'
  ),

  T(
    'cyber',
    'Cybersecurity',
    'Digital Systems Protection',
    'Security',
    'The practice of protecting computers, networks, and data from digital threats.',
    'Like protecting your digital house from unwanted visitors.',
    'សន្តិសុខសាយប័រ',
    'Cybersécurité',
    'Strong passwords and security updates help improve cybersecurity.',
    ['fw', 'enc'],
    'សន្តិសុខសាយប័រជាការការពារប្រព័ន្ធកុំព្យូទ័រ បណ្តាញ និងទិន្នន័យពីការគំរាមកំហែងឌីជីថល។',
    'La cybersécurité protège les systèmes et les données contre les menaces numériques.'
  ),

  T(
    'mysql',
    'MySQL',
    'Relational Database Management System',
    'Database',
    'A database management system that stores and organizes relational data.',
    'Like software that manages tables of information.',
    'ម៉ាយអេសឃ្យូអែល',
    'MySQL',
    'A school management system can use MySQL to store student records.',
    ['db', 'sql'],
    'MySQL ជាប្រព័ន្ធគ្រប់គ្រងមូលដ្ឋានទិន្នន័យដែលរក្សាទុកទិន្នន័យជាតារាង។',
    'MySQL est un système de gestion de bases de données relationnelles.'
  ),

  T(
    'github',
    'GitHub',
    'Code Hosting Platform',
    'Software Eng.',
    'A platform for hosting and collaborating on software projects using Git.',
    'Like an online workspace where developers share and manage code.',
    'ហ្គីតហាប់',
    'GitHub',
    'A development team can share its project on GitHub.',
    ['git'],
    'GitHub ជាវេទិកាអនឡាញសម្រាប់រក្សាទុក និងសហការលើគម្រោងកូដដោយប្រើ Git។',
    'GitHub est une plateforme de collaboration et d’hébergement de projets Git.'
  ),
];

export const getTermById = (id) =>
  terms.find((term) => term.id === id);

export const getTermsByCategory = (category) =>
  terms.filter((term) => term.cat === category);

export const searchTerms = (query) => {
  const q = query.trim().toLowerCase();

  if (!q) return terms;

  return terms.filter((term) =>
    [
      term.name,
      term.full,
      term.cat,
      term.def,
      term.simple,
      term.km,
      term.fr,
      term.kmDef,
      term.frDef,
    ].some((value) =>
      String(value || '').toLowerCase().includes(q)
    )
  );
};
