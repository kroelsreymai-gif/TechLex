
export const C = {
  primary: '#1D4ED8',
  bg: '#F8F9FF',
  surf: '#EAEFFB',
  container: '#C9D8FF',
  text: '#0B1F5C',
  sub: '#44507A',
  outline: '#73799A',
};

export const cats = [
  'Programming',
  'Database',
  'AI & ML',
  'Web Dev',
  'Software Eng.',
  'Cloud',
  'Networking',
  'Security',
];

export const catIcons = [
  'code-slash',
  'server',
  'hardware-chip',
  'globe-outline',
  'settings-outline',
  'cloud-outline',
  'git-network',
  'shield-outline',
];

// Standard technical term data structure
const T = (
  id,
  name,
  full,
  cat,
  def,
  simple,
  kmDef,
  kmSimple,
  frDef,
  frSimple,
  example,
  related = []
) => ({
  id,
  name,
  full,
  cat,
  def,
  simple,
  km: kmDef,
  kmDef,
  kmSimple,
  fr: frDef,
  frDef,
  frSimple,
  example,
  related,
});

export const terms = [

  // 1. API
  T(
    'api',
    'API',
    'Application Programming Interface',
    'Programming',

    'A set of rules and protocols that allows different software applications to communicate and exchange data or services.',

    'An API works like a waiter in a restaurant. You make a request, the waiter sends it to the kitchen, and brings the result back.',

    'API គឺជាសំណុំនៃច្បាប់ និងពិធីការដែលអនុញ្ញាតឱ្យកម្មវិធីកុំព្យូទ័រផ្សេងៗទាក់ទងគ្នា និងផ្លាស់ប្ដូរទិន្នន័យ ឬសេវាកម្ម។',

    'API ប្រៀបដូចជាអ្នកបម្រើក្នុងភោជនីយដ្ឋាន។ អ្នកបញ្ជាទិញ អ្នកបម្រើបញ្ជូនការបញ្ជាទិញទៅផ្ទះបាយ ហើយនាំលទ្ធផលមកឱ្យអ្នក។',

    'Une API est un ensemble de règles et de protocoles permettant à différentes applications de communiquer et d’échanger des données ou des services.',

    'Une API fonctionne comme un serveur dans un restaurant : vous faites une demande et il transmet celle-ci au système concerné avant de vous rapporter le résultat.',

    'A weather application uses an API to retrieve current weather information from a weather service.',

    ['rest', 'json', 'http']
  ),

  // 2. Database
  T(
    'db',
    'Database',
    'Organized collection of data',
    'Database',

    'A database is an organized collection of data that can be stored, accessed, managed, and updated efficiently.',

    'A database is like a digital filing cabinet where information is organized so you can find it quickly.',

    'មូលដ្ឋានទិន្នន័យ គឺជាបណ្ដុំនៃទិន្នន័យដែលត្រូវបានរៀបចំទុក ដើម្បីអាចរកមើល គ្រប់គ្រង និងធ្វើបច្ចុប្បន្នភាពបានយ៉ាងមានប្រសិទ្ធភាព។',

    'មូលដ្ឋានទិន្នន័យប្រៀបដូចជាទូដាក់ឯកសារឌីជីថល ដែលរៀបចំព័ត៌មានឱ្យមានរបៀប ដើម្បីងាយស្រួលស្វែងរក។',

    'Une base de données est un ensemble organisé de données pouvant être stockées, consultées, gérées et mises à jour efficacement.',

    'Une base de données ressemble à une armoire numérique dans laquelle les informations sont classées pour être retrouvées facilement.',

    'A school management system stores student records in a database.',

    ['sql', 'mysql', 'json']
  ),

  // 3. Cloud Computing
  T(
    'cloud',
    'Cloud Computing',
    'Computing over the internet',
    'Cloud',

    'Cloud computing is the delivery of computing services, including servers, storage, databases, and software, over the internet.',

    'Instead of buying and maintaining your own servers, you use computing resources provided over the internet.',

    'Cloud Computing គឺជាការផ្ដល់សេវាកម្មកុំព្យូទ័រ ដូចជា Server ការផ្ទុកទិន្នន័យ មូលដ្ឋានទិន្នន័យ និងកម្មវិធី តាមរយៈអ៊ីនធឺណិត។',

    'ជំនួសឱ្យការទិញ និងថែទាំ Server ផ្ទាល់ខ្លួន អ្នកអាចប្រើធនធានកុំព្យូទ័រដែលផ្ដល់តាមរយៈអ៊ីនធឺណិត។',

    'Le cloud computing désigne la fourniture de services informatiques, notamment des serveurs, du stockage, des bases de données et des logiciels, via Internet.',

    'Au lieu d’acheter et de gérer vos propres serveurs, vous utilisez des ressources informatiques accessibles sur Internet.',

    'A company stores its application files on a cloud service instead of using only local computers.',

    ['docker', 'server', 'db']
  ),

  // 4. Encryption
  T(
    'enc',
    'Encryption',
    'Data protection technique',
    'Security',

    'Encryption is the process of converting readable information into an encoded form to prevent unauthorized access.',

    'Encryption is like putting a message inside a locked box. Only someone with the correct key can read it.',

    'ការអ៊ិនគ្រីប (Encryption) គឺជាដំណើរការបម្លែងព័ត៌មានដែលអាចអានបាន ទៅជាទម្រង់កូដ ដើម្បីការពារការចូលប្រើប្រាស់ដោយគ្មានការអនុញ្ញាត។',

    'វាប្រៀបដូចជាការដាក់សារមួយក្នុងប្រអប់ដែលចាក់សោ។ មានតែអ្នកដែលមានសោត្រឹមត្រូវប៉ុណ្ណោះ ទើបអាចអានសារនោះបាន។',

    'Le chiffrement est le processus qui consiste à transformer des informations lisibles en données codées afin d’empêcher les accès non autorisés.',

    'Le chiffrement ressemble à un message placé dans une boîte verrouillée. Seule une personne possédant la bonne clé peut le lire.',

    'An online banking application encrypts sensitive information before transmitting it.',

    ['cyber', 'fw', 'api']
  ),

  // 5. Neural Network
  T(
    'nn',
    'Neural Network',
    'Machine learning model inspired by the brain',
    'AI & ML',

    'A neural network is a machine learning model made of interconnected nodes organized into layers that learn patterns from data.',

    'It is a computer model that learns patterns from examples, somewhat like how people learn from experience.',

    'បណ្ដាញសរសៃប្រសាទសិប្បនិម្មិត (Neural Network) គឺជាគំរូ Machine Learning ដែលបង្កើតឡើងពីថ្នាំងជាច្រើនតភ្ជាប់គ្នាជាស្រទាប់ៗ ដើម្បីរៀនរកលំនាំពីទិន្នន័យ។',

    'វាជាគំរូកុំព្យូទ័រដែលរៀនរកលំនាំពីឧទាហរណ៍ ដោយមានលក្ខណៈស្រដៀងនឹងការរៀនពីបទពិសោធន៍របស់មនុស្ស។',

    'Un réseau de neurones est un modèle d’apprentissage automatique composé de nœuds interconnectés et organisés en couches, qui apprennent des motifs à partir de données.',

    'C’est un modèle informatique qui apprend à reconnaître des motifs à partir d’exemples, un peu comme une personne apprend par expérience.',

    'A neural network can be trained to recognize handwritten numbers.',

    ['ai', 'ml', 'json']
  ),

  // 6. REST
  T(
    'rest',
    'REST',
    'Representational State Transfer',
    'Web Dev',

    'REST is an architectural style for designing networked applications and web APIs using standard HTTP methods.',

    'REST provides a structured way for applications to request, create, update, or delete information through web endpoints.',

    'REST គឺជារចនាប័ទ្មស្ថាបត្យកម្មសម្រាប់រចនាកម្មវិធីបណ្ដាញ និង Web API ដោយប្រើវិធីសាស្ត្រ HTTP ស្តង់ដារ។',

    'REST ផ្ដល់វិធីសាស្ត្ររៀបចំសម្រាប់ឱ្យកម្មវិធីស្នើសុំ បង្កើត កែប្រែ ឬលុបព័ត៌មានតាមរយៈ Web Endpoint។',

    'REST est un style architectural utilisé pour concevoir des applications réseau et des API Web à l’aide des méthodes HTTP standard.',

    'REST fournit une méthode structurée permettant aux applications de demander, créer, modifier ou supprimer des informations via des points de terminaison Web.',

    'A mobile application sends a GET request to retrieve a list of products from a REST API.',

    ['api', 'http', 'json']
  ),

  // 7. Docker
  T(
    'docker',
    'Docker',
    'Containerization platform',
    'Cloud',

    'Docker is a platform that allows developers to build, package, and run applications inside containers.',

    'Docker packages an application and its required dependencies together so it can run consistently in different environments.',

    'Docker គឺជាវេទិកាដែលអនុញ្ញាតឱ្យអ្នកអភិវឌ្ឍន៍បង្កើត រៀបចំ និងដំណើរការកម្មវិធីនៅក្នុង Container។',

    'Docker ជួយវេចខ្ចប់កម្មវិធី និងឯកសារដែលវាត្រូវការឱ្យនៅជាមួយគ្នា ដើម្បីឱ្យកម្មវិធីអាចដំណើរការបានស្រដៀងគ្នានៅក្នុងបរិស្ថានផ្សេងៗ។',

    'Docker est une plateforme permettant aux développeurs de créer, empaqueter et exécuter des applications dans des conteneurs.',

    'Docker regroupe une application et ses dépendances afin qu’elle puisse fonctionner de manière cohérente dans différents environnements.',

    'A developer uses Docker to run a web application in a container.',

    ['cloud', 'server', 'git']
  ),

  // 8. SQL
  T(
    'sql',
    'SQL',
    'Structured Query Language',
    'Database',

    'SQL is a programming language used to manage and query data stored in relational database management systems.',

    'SQL lets you ask a database for specific information, add new records, or update existing data.',

    'SQL គឺជាភាសាសម្រាប់សរសេរសំណួរ និងគ្រប់គ្រងទិន្នន័យនៅក្នុងប្រព័ន្ធគ្រប់គ្រងមូលដ្ឋានទិន្នន័យប្រភេទ Relational។',

    'SQL អនុញ្ញាតឱ្យអ្នកស្នើសុំព័ត៌មានជាក់លាក់ពីមូលដ្ឋានទិន្នន័យ បន្ថែមទិន្នន័យថ្មី ឬកែប្រែទិន្នន័យដែលមានស្រាប់។',

    'SQL est un langage utilisé pour gérer et interroger les données stockées dans les systèmes de gestion de bases de données relationnelles.',

    'SQL permet de demander des informations précises à une base de données, d’ajouter de nouveaux enregistrements ou de modifier des données existantes.',

    'SELECT * FROM students;',

    ['db', 'mysql', 'api']
  ),

  // 9. Firewall
  T(
    'fw',
    'Firewall',
    'Network traffic security system',
    'Networking',

    'A firewall is a security system that monitors and controls incoming and outgoing network traffic according to predefined security rules.',

    'A firewall works like a security guard that checks network traffic and decides which connections are allowed or blocked.',

    'Firewall គឺជាប្រព័ន្ធសុវត្ថិភាពដែលត្រួតពិនិត្យ និងគ្រប់គ្រងចរាចរណ៍បណ្ដាញចូល និងចេញ ដោយផ្អែកលើច្បាប់សុវត្ថិភាពដែលបានកំណត់។',

    'Firewall ប្រៀបដូចជាឆ្មាំសន្តិសុខដែលត្រួតពិនិត្យចរាចរណ៍បណ្ដាញ ហើយសម្រេចថាតើការតភ្ជាប់ណាអាចអនុញ្ញាត ឬត្រូវបានរារាំង។',

    'Un pare-feu est un système de sécurité qui surveille et contrôle le trafic réseau entrant et sortant selon des règles de sécurité prédéfinies.',

    'Un pare-feu fonctionne comme un agent de sécurité qui vérifie le trafic réseau et décide quelles connexions peuvent être autorisées ou bloquées.',

    'A firewall blocks unauthorized connections to a company network.',

    ['enc', 'cyber', 'server']
  ),

  // 10. Git
  T(
    'git',
    'Git',
    'Version control system',
    'Software Eng.',

    'Git is a distributed version control system used to track changes in source code and coordinate development work.',

    'Git records changes in a project so developers can review previous versions, work together, and restore earlier code when necessary.',

    'Git គឺជាប្រព័ន្ធគ្រប់គ្រងកំណែកម្មវិធីប្រភេទ Distributed ដែលប្រើសម្រាប់តាមដានការផ្លាស់ប្ដូរកូដ និងសម្របសម្រួលការងារអភិវឌ្ឍន៍កម្មវិធី។',

    'Git កត់ត្រាការផ្លាស់ប្ដូរនៅក្នុងគម្រោង ដើម្បីឱ្យអ្នកអភិវឌ្ឍន៍អាចពិនិត្យកំណែមុនៗ ធ្វើការជាក្រុម និងត្រឡប់ទៅកូដចាស់បាននៅពេលចាំបាច់។',

    'Git est un système de gestion de versions distribué utilisé pour suivre les modifications du code source et coordonner le travail de développement.',

    'Git enregistre les modifications d’un projet afin que les développeurs puissent consulter les versions précédentes, collaborer et restaurer un ancien code si nécessaire.',

    'A developer creates a Git commit after completing a new feature.',

    ['docker', 'api', 'json']
  ),
];

// Data helper functions

export const getTermById = (id) =>
  terms.find((term) => term.id === id);

export const getTermsByCategory = (category) =>
  terms.filter((term) => term.cat === category);

export const searchTerms = (query) => {
  const keyword = query.trim().toLowerCase();

  if (!keyword) return terms;

  return terms.filter((term) =>
    [
      term.name,
      term.full,
      term.def,
      term.simple,
      term.kmDef,
      term.kmSimple,
      term.frDef,
      term.frSimple,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(keyword)
  );
};
