import type { AnatomyModule } from './anatomyModulesData';

/**
 * Dedicated modules for topics that were previously routed to generic fallback
 * content. Keep each record self-contained so the detail page never displays a
 * different region's notes for a requested topic.
 */
export const anatomyAdditionalModules: Record<string, AnatomyModule> = {
  stomach: {
    id: 'stomach',
    title: 'Stomach Anatomy',
    bodyRegion: 'Abdomen',
    subject: 'Anatomy (Paper II)',
    studyTime: '40 mins',
    difficulty: 'Medium',
    importance: '⭐ Frequently Asked',
    nchCompetency: '',
    learningObjectives: [
      'Locate the stomach and describe its shape, parts, surfaces, curvatures and anatomical relations.',
      'Explain the formation of the stomach bed and the peritoneal attachments of the stomach.',
      'Trace the arterial supply, venous drainage, lymphatic drainage and nerve supply.',
      'Relate the arrangement of the stomach wall and its blood supply to common clinical conditions.'
    ],
    quickFacts: {
      definition: 'The stomach is a dilated, J-shaped part of the alimentary canal between the oesophagus and the duodenum.',
      location: 'It lies mainly in the epigastric and left hypochondriac regions, immediately below the diaphragm.',
      function: 'It stores food, mixes it with gastric secretions and releases chyme into the duodenum at a controlled rate.',
      clinicalImportance: 'Gastric ulcers, perforation, outlet obstruction and malignancy are understood more clearly when the stomach bed, blood supply and lymphatic drainage are known.',
      oneLineRevision: 'The stomach is a mobile foregut organ with two surfaces, two curvatures, four main regions and a rich arterial supply from the coeliac system.'
    },
    introduction: 'The stomach is the expanded part of the digestive tract between the oesophagus and the duodenum. Its position changes with posture, body build and the amount of food it contains. For anatomy, pay particular attention to its relations, the structures forming the stomach bed, the vessels along its curvatures and the routes followed by lymphatics.',
    definitionText: 'The stomach is an intraperitoneal, muscular organ that connects the abdominal part of the oesophagus to the first part of the duodenum. It is commonly described as J-shaped, although its shape and position vary between individuals and with the degree of distension. Its wall has four main layers: mucosa, submucosa, muscularis externa and serosa. The mucosa contains gastric pits and glands; the muscularis externa has an additional inner oblique layer that assists mixing.',
    grossAnatomy: {
      parts: [
        'Cardia: The region around the opening of the oesophagus into the stomach.',
        'Fundus: The dome-shaped part above the level of the cardiac opening. It commonly contains a gas bubble visible on an erect radiograph.',
        'Body: The largest central part, extending from the fundus towards the incisura angularis.',
        'Pyloric part: The distal region, made up of the pyloric antrum and pyloric canal, ending at the pylorus and the pyloric sphincter.',
        'Surfaces and curvatures: The stomach has anterior and posterior surfaces, a short concave lesser curvature and a long convex greater curvature.'
      ],
      relations: [
        'Anteriorly: The left lobe of the liver, diaphragm and anterior abdominal wall.',
        'Posteriorly: The lesser sac separates most of the posterior surface from the structures forming the stomach bed.',
        'The stomach bed includes the diaphragm, spleen, left kidney, left suprarenal gland, pancreas, transverse mesocolon and left colic flexure. The exact contact varies with distension.',
        'Superiorly: The fundus is related to the left dome of the diaphragm and the left pleural and lung bases.',
        'Inferiorly: The greater curvature is related to the transverse colon and transverse mesocolon.'
      ],
      anatomicalFeatures: [
        'Cardiac notch: The angle between the oesophagus and fundus.',
        'Incisura angularis: A notch on the lesser curvature that helps mark the junction between the body and pyloric part.',
        'Pyloric sphincter: A thickening of the circular muscle layer controlling passage into the duodenum.',
        'Rugae: Temporary mucosal folds that flatten when the stomach expands.',
        'The lesser omentum attaches to the lesser curvature; the greater omentum, gastrosplenic ligament and gastrophrenic ligament are attached along or near the greater curvature and fundus. The serosal covering is continuous with these peritoneal folds.'
      ]
    },
    bloodSupply: 'Arterial supply is derived from branches of the coeliac trunk. The left and right gastric arteries run along the lesser curvature. The left and right gastro-omental (gastroepiploic) arteries run along the greater curvature. Short gastric arteries, usually from the splenic artery, supply the fundus. A posterior gastric artery may be present as an additional branch of the splenic artery. Venous drainage generally follows the arteries: gastric veins drain to the portal vein, short gastric and left gastro-omental veins drain to the splenic vein, and the right gastro-omental vein drains to the superior mesenteric vein. These channels form part of the portal venous system.',
    nerveSupply: 'Parasympathetic fibres reach the stomach through the anterior and posterior vagal trunks. Sympathetic fibres travel through the greater thoracic splanchnic nerves and coeliac plexus, generally reaching the stomach with its arteries. Visceral pain fibres commonly accompany sympathetic pathways.',
    lymphaticDrainage: 'Lymph follows the arteries. Vessels from the lesser curvature pass mainly to left and right gastric nodes; those from the fundus and upper greater curvature pass towards pancreaticosplenic nodes; and those from the lower greater curvature and pyloric region pass towards gastro-omental and pyloric nodes. These pathways ultimately drain mainly to the coeliac lymph nodes. The drainage is interconnected, so tumour spread may not follow a simple one-node sequence.',
    development: 'The stomach develops from the foregut. Unequal growth of its dorsal and ventral walls produces the greater and lesser curvatures. Rotation around its longitudinal axis moves the left surface anteriorly and the right surface posteriorly. Rotation around the anteroposterior axis also changes the position of the pylorus and cardiac end. The dorsal mesogastrium contributes to the greater omentum and the lesser sac; the ventral mesogastrium contributes to the lesser omentum and falciform ligament.',
    appliedAnatomy: 'A gastric ulcer may erode into an adjacent vessel or penetrate the pancreas, particularly when it affects the posterior wall. An anterior wall perforation can release gastric contents into the peritoneal cavity and cause acute peritonitis. Scarring near the pylorus may narrow the gastric outlet. Knowledge of the gastric arterial arcades and lymphatic pathways is important when studying gastric surgery and malignancy.',
    clinicalCorrelation: 'The posterior surface of the stomach is separated from the pancreas and other parts of the stomach bed by the lesser sac. A posterior ulcer may therefore penetrate the pancreas and produce pain that radiates to the back. Gastric malignancy may spread through perigastric nodes towards the coeliac nodes; involvement of the left supraclavicular node is a recognised sign of advanced abdominal malignancy, but it is not specific to the stomach.',
    surfaceAnatomy: 'The stomach is not fixed to a single surface outline. In a typical adult, the cardia lies near the left seventh costal cartilage, while the pylorus is often near the transpyloric plane, slightly to the right of the midline. These are approximate landmarks only; position changes with respiration, posture and distension.',
    tables: [
      {
        title: 'Arterial supply of the stomach',
        headers: ['Artery', 'Usual source', 'Main area supplied'],
        rows: [
          ['Left gastric', 'Coeliac trunk', 'Upper lesser curvature and adjacent walls'],
          ['Right gastric', 'Usually hepatic artery proper', 'Lower lesser curvature'],
          ['Left gastro-omental', 'Splenic artery', 'Upper greater curvature'],
          ['Right gastro-omental', 'Gastroduodenal artery', 'Lower greater curvature'],
          ['Short gastric', 'Splenic artery', 'Fundus and upper left part of stomach']
        ]
      },
      {
        title: 'Wall layers of the stomach',
        headers: ['Layer', 'Main features', 'Function / note'],
        rows: [
          ['Mucosa', 'Simple columnar surface epithelium, gastric pits and glands', 'Secretion of mucus, acid, enzymes and hormones'],
          ['Submucosa', 'Connective tissue containing vessels, lymphatics and submucosal nerve plexus', 'Supports the mucosa and allows it to form rugae'],
          ['Muscularis externa', 'Inner oblique, middle circular and outer longitudinal layers', 'Mixing and propulsion of gastric contents'],
          ['Serosa', 'Visceral peritoneum', 'Outer covering and continuity with peritoneal folds']
        ]
      },
      {
        title: 'Parts of the stomach',
        headers: ['Part', 'Position', 'Key point'],
        rows: [
          ['Cardia', 'Around oesophageal opening', 'Receives the abdominal oesophagus'],
          ['Fundus', 'Above the cardiac opening', 'Dome-shaped; commonly contains gas'],
          ['Body', 'Central part', 'Largest region'],
          ['Pyloric part', 'Distal part', 'Antrum and canal lead to the pylorus']
        ]
      }
    ],
    flowchartSteps: {
      title: 'Lymphatic drainage of the stomach',
      steps: [
        { label: 'Gastric wall', desc: 'Lymphatic vessels begin in the mucosa and deeper layers of the stomach wall.' },
        { label: 'Regional nodes', desc: 'Vessels follow the gastric, gastro-omental, short gastric and pyloric vessels.' },
        { label: 'Coeliac nodes', desc: 'Most gastric lymph ultimately reaches the coeliac group of nodes.' },
        { label: 'Intestinal lymphatic trunks', desc: 'Lymph continues towards the larger abdominal lymphatic channels.' }
      ]
    },
    mnemonics: [
      { phrase: 'Lesser curvature: left and right gastric', meaning: 'The two gastric arteries meet along the lesser curvature.', concept: 'Arterial supply of the lesser curvature.' },
      { phrase: 'Greater curvature: left and right gastro-omental', meaning: 'The gastro-omental arteries run along the greater curvature.', concept: 'Arterial supply of the greater curvature.' }
    ],
    frequentlyConfused: [
      { conceptA: 'Cardia', conceptB: 'Fundus', explanation: 'The cardia surrounds the oesophageal opening. The fundus is the dome-shaped part above the level of that opening.' },
      { conceptA: 'Gastric bed', conceptB: 'Structures directly touching the anterior surface', explanation: 'The stomach bed refers mainly to structures related to the posterior surface across the lesser sac. The liver, diaphragm and anterior abdominal wall are important anterior relations.' },
      { conceptA: 'Gastric veins', conceptB: 'Gastric arteries', explanation: 'The veins generally accompany the arteries but drain into the portal venous system. The arteries arise from the coeliac trunk and its branches.' }
    ],
    vivaQuestions: [
      { q: 'Name the four main parts of the stomach.', a: 'Cardia, fundus, body and pyloric part.' },
      { q: 'What structures form the stomach bed?', a: 'The diaphragm, spleen, left kidney, left suprarenal gland, pancreas, transverse mesocolon and left colic flexure are commonly listed.' },
      { q: 'Which artery supplies the fundus?', a: 'The short gastric arteries, usually arising from the splenic artery.' },
      { q: 'Where does lymph from the stomach ultimately drain?', a: 'Mainly to the coeliac group of lymph nodes.' },
      { q: 'Which nerve provides parasympathetic supply to the stomach?', a: 'The vagus nerve through the anterior and posterior vagal trunks.' },
      { q: 'Why can a posterior gastric ulcer cause pain in the back?', a: 'It may penetrate the pancreas, which lies behind the stomach across the lesser sac.' }
    ],
    universityQuestions: {
      shortNotes: ['Stomach bed', 'Arterial supply of the stomach', 'Lymphatic drainage of the stomach', 'Applied anatomy of gastric ulcer'],
      longQuestions: ['Describe the stomach under the headings: parts, surfaces, curvatures, relations, blood supply, lymphatic drainage and nerve supply.'],
      veryShortQuestions: ['Name the artery supplying the lesser curvature.', 'Name the nodes receiving lymph from the stomach.', 'What is the stomach bed?']
    },
    highYieldPoints: [
      'The stomach is derived from the foregut.',
      'The lesser curvature gives attachment to the lesser omentum.',
      'The short gastric arteries usually arise from the splenic artery.',
      'The stomach bed is related to the posterior surface across the lesser sac.',
      'Gastric lymph follows the vessels and drains mainly to coeliac nodes.'
    ],
    oneMinuteRevision: [
      'Four parts: cardia, fundus, body and pyloric part.',
      'Two surfaces: anterior and posterior; two curvatures: lesser and greater.',
      'Lesser curvature: left and right gastric arteries.',
      'Greater curvature: left and right gastro-omental arteries; fundus: short gastric arteries.',
      'Parasympathetic supply is through the vagal trunks; lymph ultimately reaches coeliac nodes.',
      'Posterior ulcer may penetrate the pancreas; anterior perforation may cause peritonitis.'
    ],
    relatedTopics: [
      { title: 'Liver and Biliary System', slug: 'liver' },
      { title: 'Anterior Abdominal Wall', slug: 'abdominal-wall' },
      { title: 'Inguinal Canal and Groin', slug: 'inguinal-canal' }
    ],
    references: [
      'B.D. Chaurasia, Human Anatomy, Volume 2: Abdomen and Pelvis.',
      'Gray’s Anatomy for Students, abdomen and gastrointestinal tract sections.',
      'Moore, Clinically Oriented Anatomy, abdominal viscera section.'
    ],
    visualPlans: [
      { type: 'Gross anatomy', title: 'Stomach: anterior and posterior views', description: 'Label the cardia, fundus, body, pyloric antrum, pyloric canal, lesser and greater curvatures, and the anterior and posterior surfaces.' },
      { type: 'Relations', title: 'Stomach bed through the lesser sac', description: 'Show the posterior relations of the stomach and the lesser sac between the stomach and the pancreas and other structures.' },
      { type: 'Clinical illustration', title: 'Gastric ulcer and perforation', description: 'Compare an anterior wall perforation with a posterior ulcer penetrating towards the pancreas.' }
    ]
  },

  liver: {
    id: 'liver',
    title: 'Liver and Biliary System',
    bodyRegion: 'Abdomen',
    subject: 'Anatomy (Paper II)',
    studyTime: '50 mins',
    difficulty: 'Hard',
    importance: '⭐ Frequently Asked',
    nchCompetency: '',
    learningObjectives: [
      'Describe the surfaces, anatomical lobes, borders, peritoneal attachments and relations of the liver.',
      'Identify the porta hepatis and explain the arrangement of its main structures.',
      'Trace the hepatic arterial supply, portal venous inflow, hepatic venous drainage and biliary passages.',
      'Explain the segmental anatomy of the liver and its importance in surgery.',
      'Relate portal hypertension and other clinical conditions to the anatomy of the liver.'
    ],
    quickFacts: {
      definition: 'The liver is the largest gland in the body and a major organ of metabolism, storage, synthesis and bile production.',
      location: 'It lies mainly in the right hypochondrium and epigastrium, extending into the left hypochondrium beneath the diaphragm.',
      function: 'It receives blood from the portal vein and hepatic artery, processes absorbed substances and produces bile.',
      clinicalImportance: 'The porta hepatis, hepatic segments, portal venous system and biliary passages are central to understanding liver surgery and portal hypertension.',
      oneLineRevision: 'The liver has a dual blood supply, drains through hepatic veins into the inferior vena cava and has an organised biliary and segmental anatomy.'
    },
    introduction: 'The liver occupies much of the upper right part of the abdomen and extends across the midline. Its anatomical arrangement is important for understanding digestion, portal circulation, biliary drainage and abdominal surgery. Study the external surfaces first, then follow the structures entering and leaving the liver at the porta hepatis.',
    definitionText: 'The liver is a large, predominantly intraperitoneal gland situated immediately below the diaphragm. It has a diaphragmatic surface, a visceral surface, anatomical lobes and a functional division based on its vascular and biliary territories.',
    grossAnatomy: {
      parts: [
        'Diaphragmatic surface: Smooth and convex, related to the diaphragm. The falciform ligament is visible on its anterior aspect.',
        'Visceral surface: Irregular and related to the stomach, duodenum, right kidney, right suprarenal gland, hepatic flexure and gallbladder.',
        'Anatomical lobes: Right and left lobes are separated anteriorly by the falciform ligament. The caudate and quadrate lobes are recognised on the visceral surface.',
        'Porta hepatis: A transverse fissure on the visceral surface transmitting the portal vein, hepatic artery proper, hepatic ducts, lymphatics and autonomic nerves.',
        'Bare area: A region of the posterior surface without peritoneal covering, where the liver is in direct contact with the diaphragm.'
      ],
      relations: [
        'Superiorly: Diaphragm, with the pleural cavities and bases of the lungs separated by the diaphragm.',
        'Anteriorly: Diaphragm and anterior abdominal wall; the left lobe is related to the anterior surface of the stomach.',
        'Posteriorly: Inferior vena cava, diaphragm, right kidney and right suprarenal gland.',
        'Inferiorly: Stomach, first and second parts of the duodenum, hepatic flexure of the colon and right kidney.',
        'The gallbladder lies in a fossa on the visceral surface between the right and quadrate lobes.'
      ],
      anatomicalFeatures: [
        'The falciform ligament connects the liver to the anterior abdominal wall and diaphragm; its free margin contains the ligamentum teres hepatis.',
        'The coronary and triangular ligaments define the margins of the bare area.',
        'The lesser omentum connects the liver to the lesser curvature of the stomach and first part of the duodenum. Its free edge contains the portal triad.',
        'The functional right and left divisions are separated approximately by the plane from the gallbladder fossa to the inferior vena cava, rather than by the falciform ligament.',
        'The right and left hepatic ducts unite to form the common hepatic duct. The cystic duct from the gallbladder joins it to form the common bile duct, which descends towards the second part of the duodenum.',
        'The liver is divided into eight commonly described functional segments, each with its own portal triad branches and biliary drainage.'
      ]
    },
    bloodSupply: 'The liver has a dual inflow. The hepatic artery proper supplies oxygenated blood and the portal vein brings nutrient-rich blood from the gastrointestinal tract and spleen. Within the liver, these vessels branch into right and left distributions and then into segmental branches. Blood from hepatic sinusoids drains into central veins, then hepatic veins, which open directly into the inferior vena cava. Hepatic veins do not pass through the porta hepatis.',
    nerveSupply: 'The liver receives autonomic fibres through the hepatic plexus. Sympathetic fibres arise from the coeliac plexus and parasympathetic fibres are carried mainly by the vagal trunks. The liver capsule and adjacent peritoneum are pain-sensitive; irritation of the diaphragmatic peritoneum may produce referred pain towards the right shoulder through the phrenic nerve.',
    lymphaticDrainage: 'Deep lymphatics accompany the portal triad towards hepatic nodes at the porta hepatis and then to coeliac nodes. Some lymph from the posterior and bare-area regions passes through diaphragmatic and phrenic nodes towards posterior mediastinal nodes. Superficial lymphatic channels follow the peritoneal ligaments and may drain towards diaphragmatic or abdominal nodes.',
    development: 'The liver develops from the hepatic diverticulum, an endodermal outgrowth of the distal foregut that grows into the septum transversum. The cranial part forms the hepatic cords and intrahepatic biliary passages; the caudal part contributes to the gallbladder and cystic duct. Mesenchyme in the septum transversum contributes to the supporting connective tissue and hepatic sinusoids. The liver becomes an important site of blood cell formation during foetal life.',
    appliedAnatomy: 'Portal hypertension develops when resistance to portal blood flow increases. This can lead to portosystemic collateral pathways, splenomegaly and ascites. Cirrhosis alters the architecture of the liver and may impair both portal flow and hepatic function. Segmental anatomy helps surgeons plan resections while preserving functioning liver tissue. Injury to the liver may cause significant haemorrhage because of its rich blood supply.',
    clinicalCorrelation: 'The portal triad travels in the hepatoduodenal ligament and can be temporarily compressed during the Pringle manoeuvre to control hepatic inflow during surgery. The hepatic veins drain separately into the inferior vena cava. This distinction is important: portal structures enter or leave through the porta hepatis, while hepatic veins leave through the posterior surface.',
    surfaceAnatomy: 'The upper border of the liver follows the right fifth intercostal space in the midclavicular line in an average adult, but surface levels vary with respiration and body build. The lower border is usually near the right costal margin during quiet breathing and may descend on inspiration. The liver should not be described as having a fixed palpable lower edge in every healthy person.',
    tables: [
      {
        title: 'Structures at the porta hepatis',
        headers: ['Structure', 'Typical position', 'Direction'],
        rows: [
          ['Right and left hepatic ducts', 'Anterior and to the right in the usual arrangement', 'Bile leaves the liver'],
          ['Hepatic artery proper and branches', 'Anterior and to the left in the usual arrangement', 'Arterial blood enters the liver'],
          ['Portal vein and branches', 'Posterior', 'Portal blood enters the liver'],
          ['Lymphatics and autonomic nerves', 'Travel with the portal structures', 'Lymph and nerve fibres pass to and from the liver']
        ]
      },
      {
        title: 'Hepatic inflow and outflow',
        headers: ['Vessel', 'Role', 'Destination / source'],
        rows: [
          ['Portal vein', 'Nutrient-rich venous inflow', 'Formed by the superior mesenteric and splenic veins behind the neck of the pancreas'],
          ['Hepatic artery proper', 'Arterial inflow', 'Continuation of the common hepatic artery after the gastroduodenal artery arises'],
          ['Hepatic veins', 'Venous outflow', 'Drain directly into the inferior vena cava']
        ]
      },
      {
        title: 'Anatomical and functional lobes',
        headers: ['Division', 'Basis', 'Use'],
        rows: [
          ['Right and left anatomical lobes', 'External surface landmarks, including the falciform ligament', 'Gross anatomical description'],
          ['Caudate and quadrate lobes', 'Visceral surface landmarks', 'Named anatomical areas'],
          ['Functional right and left liver', 'Portal and biliary distribution', 'Surgical and segmental anatomy']
        ]
      }
    ],
    flowchartSteps: {
      title: 'Flow of blood through the liver',
      steps: [
        { label: 'Portal vein and hepatic artery', desc: 'Both vessels enter the liver at the porta hepatis.' },
        { label: 'Right and left branches', desc: 'The vessels divide into lobar and segmental branches.' },
        { label: 'Sinusoids', desc: 'Blood from portal venules and hepatic arterioles mixes within the hepatic sinusoids.' },
        { label: 'Central veins', desc: 'Sinusoidal blood drains towards central veins and larger hepatic veins.' },
        { label: 'Inferior vena cava', desc: 'Hepatic veins open directly into the inferior vena cava.' }
      ]
    },
    mnemonics: [
      { phrase: 'Portal triad: duct, artery, vein', meaning: 'The bile duct, hepatic arterial branch and portal venous branch travel together in the hepatoduodenal ligament.', concept: 'Structures at the porta hepatis.' }
    ],
    frequentlyConfused: [
      { conceptA: 'Anatomical division of the liver', conceptB: 'Functional division of the liver', explanation: 'The falciform ligament is a surface landmark between the anatomical right and left lobes. Functional division is based on portal and biliary territories and is used for segmental surgery.' },
      { conceptA: 'Portal vein', conceptB: 'Hepatic vein', explanation: 'The portal vein brings blood into the liver at the porta hepatis. Hepatic veins carry blood away from the liver directly into the inferior vena cava.' },
      { conceptA: 'Porta hepatis', conceptB: 'Bare area', explanation: 'The porta hepatis is a fissure transmitting the portal triad and associated structures. The bare area is a region of the liver without peritoneal covering, in contact with the diaphragm.' }
    ],
    vivaQuestions: [
      { q: 'What are the two sources of blood entering the liver?', a: 'The portal vein and hepatic artery proper.' },
      { q: 'Which structures form the portal triad?', a: 'A branch of the portal vein, a branch of the hepatic artery and a hepatic duct, with lymphatics and autonomic nerves accompanying them.' },
      { q: 'Do hepatic veins pass through the porta hepatis?', a: 'No. Hepatic veins drain directly into the inferior vena cava on the posterior surface.' },
      { q: 'What is the bare area of the liver?', a: 'A region on the posterior surface that lacks peritoneal covering and is in direct contact with the diaphragm.' },
      { q: 'What is the basis of functional liver segments?', a: 'The distribution of portal venous and hepatic arterial branches and the corresponding biliary drainage.' },
      { q: 'Where does lymph from the liver mainly drain?', a: 'Deep lymphatics mainly reach hepatic nodes at the porta hepatis and then coeliac nodes; some posterior channels reach diaphragmatic and thoracic nodes.' }
    ],
    universityQuestions: {
      shortNotes: ['Porta hepatis', 'Bare area of the liver', 'Functional segments of the liver', 'Blood supply and lymphatic drainage of the liver'],
      longQuestions: ['Describe the liver under the headings: surfaces, lobes, relations, peritoneal attachments, blood supply, venous drainage and lymphatic drainage.'],
      veryShortQuestions: ['Name the two sources of blood entering the liver.', 'Where do hepatic veins drain?', 'What passes through the porta hepatis?']
    },
    highYieldPoints: [
      'The liver is derived from the endoderm of the hepatic diverticulum.',
      'The portal vein and hepatic artery provide dual inflow.',
      'Hepatic veins drain directly into the inferior vena cava.',
      'The porta hepatis transmits the portal triad, lymphatics and autonomic nerves.',
      'Functional segments are based on vascular and biliary territories.',
      'The falciform ligament does not define the functional right-left division.'
    ],
    oneMinuteRevision: [
      'Location: Mainly right hypochondrium and epigastrium, extending into the left hypochondrium.',
      'Surfaces: Diaphragmatic and visceral; posterior bare area.',
      'Porta hepatis: hepatic duct, hepatic artery and portal vein, with lymphatics and nerves.',
      'Blood in: portal vein and hepatic artery; blood out: hepatic veins into IVC.',
      'Functional anatomy: eight commonly described segments.',
      'Lymph: mainly hepatic nodes, then coeliac nodes; some posterior drainage reaches diaphragmatic/thoracic nodes.'
    ],
    relatedTopics: [
      { title: 'Stomach Anatomy', slug: 'stomach' },
      { title: 'Kidneys and Ureters', slug: 'kidneys' },
      { title: 'Abdominal Wall', slug: 'abdominal-wall' }
    ],
    references: [
      'B.D. Chaurasia, Human Anatomy, Volume 2: Abdomen and Pelvis.',
      'Gray’s Anatomy for Students, liver and biliary system sections.',
      'Moore, Clinically Oriented Anatomy, abdominal viscera section.'
    ],
    visualPlans: [
      { type: 'Gross anatomy', title: 'Liver: diaphragmatic and visceral surfaces', description: 'Label anatomical lobes, porta hepatis, gallbladder fossa, grooves, bare area and peritoneal attachments.' },
      { type: 'Vascular anatomy', title: 'Portal triad and hepatic veins', description: 'Show portal venous and arterial inflow separately from hepatic venous outflow into the inferior vena cava.' },
      { type: 'Segmental anatomy', title: 'Functional segments of the liver', description: 'Illustrate the commonly described eight segments and their portal and hepatic venous relationships.' }
    ]
  },

  kidneys: {
    id: 'kidneys',
    title: 'Kidneys and Ureters',
    bodyRegion: 'Abdomen',
    subject: 'Anatomy (Paper II)',
    studyTime: '50 mins',
    difficulty: 'Hard',
    importance: '⭐ Frequently Asked',
    nchCompetency: '',
    learningObjectives: [
      'Describe the position, coverings, external features and internal structure of the kidneys.',
      'Explain the relations of the right and left kidneys and the arrangement of structures at the hilum.',
      'Trace renal arterial supply, venous drainage, lymphatic drainage and nerve supply.',
      'Describe the development, ascent and rotation of the kidneys and common congenital variations.',
      'Identify the course and normal constrictions of the ureters.'
    ],
    quickFacts: {
      definition: 'The kidneys are paired, bean-shaped, retroperitoneal organs that filter blood and form urine.',
      location: 'They lie on the posterior abdominal wall, usually extending from approximately T12 to L3; the right kidney is commonly slightly lower than the left.',
      function: 'They regulate fluid, electrolyte and acid-base balance, remove waste products and contribute to blood pressure regulation and erythropoietin production.',
      clinicalImportance: 'The renal hilum, segmental arteries, ureteric constrictions and posterior relations are important in renal surgery, urinary obstruction and imaging.',
      oneLineRevision: 'Kidneys are retroperitoneal organs; at the hilum the renal vein is anterior, the renal artery is intermediate and the renal pelvis is posterior.'
    },
    introduction: 'The kidneys lie against the posterior abdominal wall, outside the peritoneal cavity. Their position, coverings and relations explain the route of surgical approaches and the way renal pain may be felt. Begin with the coverings and hilum, then study the segmental blood supply and follow the ureter to the urinary bladder.',
    definitionText: 'Each kidney is a retroperitoneal, bean-shaped organ enclosed by a fibrous capsule and surrounded by perirenal fat and renal fascia. The medial border contains the hilum, which opens into the renal sinus.',
    grossAnatomy: {
      parts: [
        'External features: Each kidney has anterior and posterior surfaces, superior and inferior poles, and medial and lateral borders. The lateral border is convex; the medial border is concave and contains the hilum.',
        'Coverings from inside out: Fibrous renal capsule, perirenal fat, renal fascia and pararenal fat. The exact description of fascial layers varies slightly between texts.',
        'Hilum: A vertical slit on the medial border that leads into the renal sinus. The main structures are arranged from anterior to posterior as renal vein, renal artery and renal pelvis (V-A-P).',
        'Internal structure: The cortex surrounds the medulla. Renal pyramids point towards the minor calyces through their papillae; minor calyces join to form major calyces, which drain into the renal pelvis.',
        'Renal segments: The kidney is commonly divided into five vascular segments supplied by segmental branches of the renal artery.'
      ],
      relations: [
        'Posterior relations on both sides include the diaphragm, psoas major, quadratus lumborum and transversus abdominis, with the subcostal and iliohypogastric/ilioinguinal nerves crossing the posterior surface.',
        'The right kidney is related anteriorly to the right suprarenal gland, liver, second part of the duodenum, right colic flexure and small intestine.',
        'The left kidney is related anteriorly to the left suprarenal gland, stomach, spleen, pancreas, left colic flexure and jejunal loops.',
        'The right kidney is usually lower because of the large right lobe of the liver.',
        'The suprarenal gland is related to the superior pole but is separated from the kidney by a fascial septum.'
      ],
      anatomicalFeatures: [
        'The renal sinus contains the renal pelvis, major and minor calyces, vessels, nerves, lymphatics and fat.',
        'The renal columns are extensions of cortical tissue between the medullary pyramids.',
        'The renal papilla is the apex of a medullary pyramid and projects into a minor calyx.',
        'The kidney is commonly described as having five vascular segments: apical, upper, middle, lower and posterior. Segmental renal arteries are functionally end arteries; interruption of one may produce infarction in its territory.',
        'The ureter begins as the continuation of the renal pelvis at the ureteropelvic junction.'
      ]
    },
    bloodSupply: 'Each renal artery usually arises from the abdominal aorta just below the origin of the superior mesenteric artery. It divides into anterior and posterior divisions and then into segmental arteries. Segmental branches give rise to interlobar, arcuate and interlobular arteries within the kidney. Renal veins drain into the inferior vena cava. The left renal vein is longer and passes anterior to the aorta; it commonly receives the left suprarenal and left gonadal veins.',
    nerveSupply: 'The kidneys receive autonomic fibres through the renal plexus, mainly from thoracic and upper lumbar sympathetic pathways, with parasympathetic contribution traditionally described through the vagus. Visceral pain fibres accompany sympathetic pathways and commonly enter spinal segments around T10–L1, which helps explain referred pain towards the flank and groin.',
    lymphaticDrainage: 'Renal lymphatics follow the renal vessels and drain mainly to lateral aortic (para-aortic) lymph nodes near the origins of the renal arteries. Lymph from the upper ureter also reaches lumbar nodes; lower ureteric drainage follows pelvic lymphatic pathways.',
    development: 'The definitive kidney develops from the metanephros, through interaction between the ureteric bud and metanephric mesenchyme. It begins in the pelvic region and normally ascends to the upper lumbar region while rotating so that the hilum faces medially. During ascent it receives successive arterial branches from the aorta; some lower vessels may persist as accessory renal arteries. A horseshoe kidney is usually formed by fusion of the lower poles and commonly has limited ascent because the fused organ is held below the inferior mesenteric artery.',
    appliedAnatomy: 'A stone may lodge at one of the three commonly described ureteric constrictions: the pelviureteric junction, the point where the ureter crosses the iliac vessels at the pelvic brim, or the vesicoureteric junction. Renal segmental arteries are end arteries, so injury or occlusion can cause segmental infarction. A horseshoe kidney may be lower than normal and may have variant vessels. The kidney can be approached posteriorly because it is retroperitoneal, but the pleura and subcostal structures must be considered.',
    clinicalCorrelation: 'Pain from the kidney and upper ureter may radiate from the loin towards the groin as a ureteric calculus moves downwards. The right and left renal veins have different relations: the left is longer and crosses anterior to the aorta, making it relevant to the course of the left gonadal and suprarenal veins. The right suprarenal vein usually drains directly into the inferior vena cava, while the left commonly drains into the left renal vein.',
    surfaceAnatomy: 'The kidneys are deep posterior organs and are not normally palpable in most adults. The costovertebral angle, between the twelfth rib and the lateral border of the erector spinae, is a useful surface region for clinical examination. The lower pole may descend slightly during inspiration.',
    tables: [
      {
        title: 'Structures at the renal hilum',
        headers: ['Anterior to posterior', 'Structure', 'Direction'],
        rows: [
          ['1', 'Renal vein', 'Carries blood to the inferior vena cava'],
          ['2', 'Renal artery', 'Brings arterial blood from the abdominal aorta'],
          ['3', 'Renal pelvis / upper ureter', 'Carries urine towards the urinary bladder']
        ]
      },
      {
        title: 'Common ureteric constrictions',
        headers: ['Site', 'Anatomical landmark', 'Clinical relevance'],
        rows: [
          ['Pelviureteric junction', 'Where renal pelvis becomes ureter', 'A common site for a calculus to lodge'],
          ['Pelvic brim', 'Where ureter crosses the iliac vessels', 'A common narrowing during its descent'],
          ['Vesicoureteric junction', 'Where ureter enters the bladder wall', 'A narrow oblique passage through the bladder wall']
        ]
      },
      {
        title: 'Right and left kidney: anterior relations',
        headers: ['Right kidney', 'Left kidney'],
        rows: [
          ['Right suprarenal gland', 'Left suprarenal gland'],
          ['Liver', 'Stomach'],
          ['Second part of duodenum', 'Spleen'],
          ['Right colic flexure and small intestine', 'Pancreas, left colic flexure and jejunum']
        ]
      }
    ],
    flowchartSteps: {
      title: 'Flow of urine from the kidney',
      steps: [
        { label: 'Collecting ducts', desc: 'Urine passes towards the papilla at the apex of a renal pyramid.' },
        { label: 'Minor calyx', desc: 'Each papilla projects into a minor calyx.' },
        { label: 'Major calyx', desc: 'Several minor calyces unite to form major calyces.' },
        { label: 'Renal pelvis', desc: 'Major calyces drain into the funnel-shaped renal pelvis.' },
        { label: 'Ureter', desc: 'The renal pelvis continues as the ureter and carries urine to the bladder.' }
      ]
    },
    mnemonics: [
      { phrase: 'V-A-P at the hilum', meaning: 'Renal vein, renal artery, renal pelvis from anterior to posterior.', concept: 'Arrangement of the main structures at the renal hilum.' }
    ],
    frequentlyConfused: [
      { conceptA: 'Renal sinus', conceptB: 'Renal hilum', explanation: 'The hilum is the opening on the medial border. The renal sinus is the internal space entered through the hilum and contains the pelvis, calyces, vessels, nerves, lymphatics and fat.' },
      { conceptA: 'Renal cortex', conceptB: 'Renal medulla', explanation: 'The cortex forms the outer zone and extends between pyramids as renal columns. The medulla contains the pyramids whose papillae project into minor calyces.' },
      { conceptA: 'Renal artery', conceptB: 'Segmental renal artery', explanation: 'The renal artery is the main vessel entering the kidney. Segmental arteries are its regional branches and behave as end arteries.' }
    ],
    vivaQuestions: [
      { q: 'Are the kidneys intraperitoneal or retroperitoneal?', a: 'They are retroperitoneal organs on the posterior abdominal wall.' },
      { q: 'What is the order of structures at the renal hilum from anterior to posterior?', a: 'Renal vein, renal artery and renal pelvis (V-A-P).' },
      { q: 'Name the three common constrictions of the ureter.', a: 'The pelviureteric junction, crossing of the iliac vessels at the pelvic brim, and the vesicoureteric junction.' },
      { q: 'Why is the right kidney usually lower than the left?', a: 'The large right lobe of the liver occupies space above it.' },
      { q: 'Where do renal lymphatics drain?', a: 'Mainly to lateral aortic (para-aortic) lymph nodes.' },
      { q: 'What is a horseshoe kidney?', a: 'A congenital fusion anomaly, most often involving the lower poles, in which ascent is commonly limited below the inferior mesenteric artery.' }
    ],
    universityQuestions: {
      shortNotes: ['Coverings of the kidney', 'Structures at the renal hilum', 'Segmental blood supply of the kidney', 'Congenital anomalies of the kidney', 'Constrictions of the ureter'],
      longQuestions: ['Describe the kidney under the headings: position, external features, coverings, relations, internal structure, blood supply, lymphatic drainage and nerve supply.'],
      veryShortQuestions: ['What is the order of structures at the renal hilum?', 'Name the three ureteric constrictions.', 'Which lymph nodes receive lymph from the kidney?']
    },
    highYieldPoints: [
      'The kidneys are retroperitoneal and lie on the posterior abdominal wall.',
      'The right kidney is usually slightly lower than the left.',
      'At the hilum, the renal vein is anterior to the renal artery, which is anterior to the renal pelvis.',
      'Segmental arteries are end arteries.',
      'The three common ureteric constrictions are important in the passage of urinary calculi.',
      'The definitive kidney develops from the metanephros.'
    ],
    oneMinuteRevision: [
      'Position: approximately T12 to L3, retroperitoneal; right kidney usually lower.',
      'Coverings: fibrous capsule, perirenal fat, renal fascia and pararenal fat.',
      'Hilum: vein, artery, pelvis from anterior to posterior.',
      'Blood: renal arteries from the aorta; renal veins drain to the IVC.',
      'Lymph: lateral aortic / para-aortic nodes.',
      'Ureteric constrictions: PUJ, pelvic brim and VUJ.'
    ],
    relatedTopics: [
      { title: 'Stomach Anatomy', slug: 'stomach' },
      { title: 'Liver and Biliary System', slug: 'liver' },
      { title: 'Abdominal Wall', slug: 'abdominal-wall' }
    ],
    references: [
      'B.D. Chaurasia, Human Anatomy, Volume 2: Abdomen and Pelvis.',
      'Gray’s Anatomy for Students, urinary system section.',
      'Moore, Clinically Oriented Anatomy, posterior abdominal wall and urinary organs sections.'
    ],
    visualPlans: [
      { type: 'Gross anatomy', title: 'Kidney: external and sectioned views', description: 'Label the cortex, medulla, renal pyramids, papillae, calyces, renal pelvis, hilum and renal sinus.' },
      { type: 'Relations', title: 'Anterior relations of the right and left kidneys', description: 'Compare the organ relations on each side and show the retroperitoneal position.' },
      { type: 'Development', title: 'Ascent and rotation of the kidneys', description: 'Illustrate the pelvic origin, ascent, medial rotation and common fusion or ectopic variations.' }
    ]
  },

  'femoral-triangle': {
    id: 'femoral-triangle',
    title: 'Femoral Triangle',
    bodyRegion: 'Thigh / Lower Limb',
    subject: 'Anatomy (Paper II)',
    studyTime: '35 mins',
    difficulty: 'Medium',
    importance: '⭐ Frequently Asked',
    nchCompetency: '',
    learningObjectives: [
      'Identify the boundaries, roof and floor of the femoral triangle.',
      'List its contents in the correct lateral-to-medial order and describe their relations.',
      'Explain the femoral sheath, femoral canal and femoral ring.',
      'Relate the anatomy to femoral pulse palpation, vascular access and femoral hernia.'
    ],
    quickFacts: {
      definition: 'The femoral triangle is a triangular intermuscular space in the upper anterior thigh.',
      location: 'It lies immediately below the inguinal ligament in the proximal anterior thigh.',
      function: 'It provides a passage for the femoral neurovascular bundle between the pelvis and lower limb.',
      clinicalImportance: 'The femoral artery pulse is felt here; the region is important for vascular access and understanding femoral hernia.',
      oneLineRevision: 'Boundaries: inguinal ligament, sartorius and adductor longus; contents from lateral to medial: femoral nerve, artery, vein and femoral canal.'
    },
    introduction: 'The femoral triangle is an important passage at the junction of the pelvis and lower limb. It contains the femoral nerve and major vessels as they enter the thigh. Learn its boundaries first, then identify the contents in order; this makes its clinical importance much easier to understand.',
    definitionText: 'The femoral triangle is a triangular depression in the upper anterior thigh, bounded superiorly by the inguinal ligament, laterally by sartorius and medially by adductor longus.',
    grossAnatomy: {
      parts: [
        'Base: The inguinal ligament forms the superior boundary.',
        'Lateral boundary: Medial border of sartorius.',
        'Medial boundary: Medial border of adductor longus.',
        'Apex: The point where sartorius crosses adductor longus; the triangle continues into the adductor canal.',
        'Roof: Skin, superficial fascia with superficial vessels and lymph nodes, and fascia lata including the cribriform fascia.',
        'Floor: Mainly iliopsoas laterally and pectineus medially; the lower part may also include adductor longus.'
      ],
      relations: [
        'The femoral nerve lies lateral to the femoral sheath and is separated from the femoral artery by the iliopsoas fascia.',
        'The femoral artery and vein lie within the femoral sheath. The femoral canal is the medial compartment of the sheath.',
        'The femoral vein lies medial to the femoral artery near the inguinal ligament; their relationship changes as the vessels descend.',
        'The femoral branch of the genitofemoral nerve and the lateral cutaneous nerve of the thigh are nearby but are not contents of the femoral sheath.'
      ],
      anatomicalFeatures: [
        'Contents from lateral to medial are remembered as NAVEL: femoral Nerve, femoral Artery, femoral Vein, Empty space (femoral canal) and Lymphatics.',
        'The femoral nerve is outside the femoral sheath and does not pass through the femoral canal.',
        'The femoral sheath is a funnel-shaped fascial sleeve formed by downward prolongations of the transversalis fascia anteriorly and iliac fascia posteriorly. It has three compartments: lateral for the artery, intermediate for the vein and medial for the femoral canal.',
        'The femoral ring is the proximal opening of the femoral canal. It is a potential site for a femoral hernia.',
        'The femoral pulse is palpated just inferior to the inguinal ligament, approximately midway between the anterior superior iliac spine and pubic symphysis.'
      ]
    },
    bloodSupply: 'The femoral artery is the main arterial structure in the triangle and is the continuation of the external iliac artery distal to the inguinal ligament. The profunda femoris artery usually arises from it within the triangle and gives off medial and lateral circumflex femoral branches and perforating branches. Venous return is through the femoral vein, which becomes the external iliac vein as it passes deep to the inguinal ligament.',
    nerveSupply: 'The femoral nerve (L2–L4, posterior divisions of the ventral rami) enters the thigh lateral to the femoral sheath and divides into muscular and cutaneous branches. The saphenous nerve is its major cutaneous branch to the medial leg and foot. The femoral branch of the genitofemoral nerve supplies skin over the upper anterior thigh and is not a content of the femoral sheath.',
    lymphaticDrainage: 'Superficial inguinal lymph nodes lie in the superficial fascia and receive lymph from much of the superficial lower limb, lower anterior abdominal wall and perineal region. Deep inguinal nodes lie medial to the femoral vein; the highest deep node is often called the node of Cloquet. Deep lymphatics accompany the femoral vessels towards the external iliac nodes.',
    development: 'The femoral triangle has no separate embryological organ development. Its nerves, vessels and muscles develop as part of the lower limb and pelvic girdle. For undergraduate anatomy, the clinically relevant point is the adult arrangement of the neurovascular bundle and the fascial compartments.',
    appliedAnatomy: 'The femoral artery pulse can be palpated just below the inguinal ligament. The artery may be accessed percutaneously for selected diagnostic and interventional procedures, with careful attention to the level of puncture and surrounding structures. A femoral hernia passes through the femoral ring into the femoral canal and may become strangulated because the ring has firm boundaries.',
    clinicalCorrelation: 'A femoral hernia usually appears below the inguinal ligament and medial to the femoral vein. It is more common in women than men and can be difficult to distinguish from an inguinal hernia on inspection alone. The femoral nerve is outside the femoral sheath, so it should not be included among the structures passing through the femoral canal.',
    surfaceAnatomy: 'The inguinal ligament can be traced from the anterior superior iliac spine to the pubic tubercle. The femoral artery pulse is felt just below the ligament at the mid-inguinal point, which is midway between the anterior superior iliac spine and pubic symphysis. This is not the same as the midpoint of the inguinal ligament.',
    tables: [
      {
        title: 'Boundaries of the femoral triangle',
        headers: ['Boundary', 'Structure'],
        rows: [
          ['Superior / base', 'Inguinal ligament'],
          ['Lateral', 'Medial border of sartorius'],
          ['Medial', 'Medial border of adductor longus'],
          ['Floor', 'Iliopsoas laterally; pectineus and adjoining adductor longus medially'],
          ['Roof', 'Skin, superficial fascia and fascia lata']
        ]
      },
      {
        title: 'Contents from lateral to medial',
        headers: ['Order', 'Structure', 'Important point'],
        rows: [
          ['N', 'Femoral nerve', 'Outside the femoral sheath'],
          ['A', 'Femoral artery', 'Lateral compartment of the femoral sheath'],
          ['V', 'Femoral vein', 'Intermediate compartment of the sheath'],
          ['E', 'Femoral canal', 'Medial compartment; contains loose tissue and lymphatics'],
          ['L', 'Deep inguinal lymphatics', 'Include the deep inguinal nodes']
        ]
      },
      {
        title: 'Femoral ring boundaries',
        headers: ['Direction', 'Boundary'],
        rows: [
          ['Anterior', 'Inguinal ligament'],
          ['Posterior', 'Pectineal ligament and pectineus fascia'],
          ['Medial', 'Lacunar ligament'],
          ['Lateral', 'Femoral vein']
        ]
      }
    ],
    flowchartSteps: {
      title: 'Path of a femoral hernia',
      steps: [
        { label: 'Femoral ring', desc: 'Abdominal contents enter the proximal opening of the femoral canal.' },
        { label: 'Femoral canal', desc: 'The sac descends within the medial compartment of the femoral sheath.' },
        { label: 'Saphenous opening', desc: 'The hernia may emerge through the saphenous opening in the fascia lata.' },
        { label: 'Clinical position', desc: 'The swelling lies below the inguinal ligament and medial to the femoral vein.' }
      ]
    },
    mnemonics: [
      { phrase: 'NAVEL', meaning: 'Nerve, Artery, Vein, Empty space (femoral canal), Lymphatics from lateral to medial.', concept: 'Contents of the femoral triangle.' }
    ],
    frequentlyConfused: [
      { conceptA: 'Mid-inguinal point', conceptB: 'Midpoint of the inguinal ligament', explanation: 'The mid-inguinal point lies midway between the anterior superior iliac spine and pubic symphysis. The midpoint of the inguinal ligament lies midway between the anterior superior iliac spine and pubic tubercle.' },
      { conceptA: 'Femoral nerve', conceptB: 'Femoral canal', explanation: 'The femoral nerve lies lateral to the femoral sheath. The femoral canal is the medial compartment within the sheath.' },
      { conceptA: 'Femoral hernia', conceptB: 'Inguinal hernia', explanation: 'A femoral hernia passes below the inguinal ligament through the femoral ring. An inguinal hernia passes through the inguinal canal and lies above the ligament.' }
    ],
    vivaQuestions: [
      { q: 'What forms the base of the femoral triangle?', a: 'The inguinal ligament.' },
      { q: 'Name the boundaries of the femoral triangle.', a: 'Inguinal ligament superiorly, sartorius laterally and adductor longus medially.' },
      { q: 'What is the lateral-to-medial order of the main contents?', a: 'Femoral nerve, femoral artery, femoral vein, femoral canal and lymphatics (NAVEL).' },
      { q: 'Is the femoral nerve inside the femoral sheath?', a: 'No. It lies lateral to the sheath.' },
      { q: 'Which compartment of the femoral sheath contains the femoral canal?', a: 'The medial compartment.' },
      { q: 'Where is a femoral hernia found in relation to the inguinal ligament?', a: 'It passes below the inguinal ligament through the femoral ring.' }
    ],
    universityQuestions: {
      shortNotes: ['Boundaries and contents of the femoral triangle', 'Femoral sheath and femoral canal', 'Femoral ring and femoral hernia', 'Surface marking of the femoral artery'],
      longQuestions: ['Describe the femoral triangle under the headings: boundaries, roof, floor, contents and applied anatomy.'],
      veryShortQuestions: ['Name the medial boundary of the femoral triangle.', 'Which structure lies outside the femoral sheath?', 'Name the medial compartment of the femoral sheath.']
    },
    highYieldPoints: [
      'The inguinal ligament forms the base of the femoral triangle.',
      'Sartorius and adductor longus form its lateral and medial boundaries.',
      'The femoral nerve is outside the femoral sheath.',
      'The femoral canal is the medial compartment of the femoral sheath.',
      'The femoral ring is bounded medially by the lacunar ligament and laterally by the femoral vein.',
      'A femoral hernia lies below the inguinal ligament.'
    ],
    oneMinuteRevision: [
      'Boundaries: inguinal ligament, sartorius and adductor longus.',
      'Floor: iliopsoas and pectineus, with adductor longus inferiorly.',
      'Roof: skin, superficial fascia and fascia lata.',
      'Contents lateral to medial: NAVEL.',
      'Femoral nerve is outside the femoral sheath.',
      'Femoral hernia: below the inguinal ligament, medial to the femoral vein.'
    ],
    relatedTopics: [
      { title: 'Femur', slug: 'femur' },
      { title: 'Hip Joint', slug: 'hip-joint' },
      { title: 'Popliteal Fossa', slug: 'popliteal-fossa' }
    ],
    references: [
      'B.D. Chaurasia, Human Anatomy, Volume 2: Lower Limb.',
      'Gray’s Anatomy for Students, lower limb section.',
      'Moore, Clinically Oriented Anatomy, lower limb section.'
    ],
    visualPlans: [
      { type: 'Regional anatomy', title: 'Femoral triangle boundaries and floor', description: 'Show the inguinal ligament, sartorius, adductor longus, iliopsoas and pectineus.' },
      { type: 'Neurovascular anatomy', title: 'Femoral triangle contents', description: 'Label the femoral nerve, artery, vein and canal from lateral to medial, and distinguish structures inside and outside the femoral sheath.' },
      { type: 'Clinical illustration', title: 'Femoral ring and femoral hernia', description: 'Show the four boundaries of the femoral ring and the position of a femoral hernia relative to the inguinal ligament and femoral vein.' }
    ]
  },

  'popliteal-fossa': {
    id: 'popliteal-fossa',
    title: 'Popliteal Fossa',
    bodyRegion: 'Knee / Lower Limb',
    subject: 'Anatomy (Paper II)',
    studyTime: '35 mins',
    difficulty: 'Medium',
    importance: '⭐ Frequently Asked',
    nchCompetency: '',
    learningObjectives: [
      'Describe the boundaries, roof and floor of the popliteal fossa.',
      'Identify the contents and explain their arrangement from superficial to deep.',
      'Trace the popliteal artery and vein and the tibial and common fibular nerves.',
      'Relate the fossa to popliteal aneurysm, Baker cyst and common fibular nerve injury.'
    ],
    quickFacts: {
      definition: 'The popliteal fossa is a diamond-shaped intermuscular space behind the knee joint.',
      location: 'It lies on the posterior aspect of the knee, between the hamstring muscles above and the heads of gastrocnemius below.',
      function: 'It provides a passage for major vessels and nerves between the thigh and leg.',
      clinicalImportance: 'The popliteal artery is deep and relatively fixed in the fossa; the common fibular nerve is vulnerable near the head and neck of the fibula.',
      oneLineRevision: 'From superficial to deep in the central fossa: tibial nerve, popliteal vein and popliteal artery.'
    },
    introduction: 'The popliteal fossa is the space behind the knee. It contains the main vessels and nerves passing between the thigh and leg, along with lymph nodes and fat. The easiest way to study it is to learn the muscular boundaries, identify the floor and roof, and then trace each neurovascular structure through the space.',
    definitionText: 'The popliteal fossa is a diamond-shaped depression on the posterior aspect of the knee, bounded by the hamstring muscles above and the heads of gastrocnemius below.',
    grossAnatomy: {
      parts: [
        'Superolateral boundary: Biceps femoris.',
        'Superomedial boundary: Semimembranosus, with semitendinosus lying superficially and medially.',
        'Inferolateral boundary: Lateral head of gastrocnemius, often with plantaris nearby.',
        'Inferomedial boundary: Medial head of gastrocnemius.',
        'Roof: Skin, superficial fascia and deep popliteal fascia. The small saphenous vein and posterior cutaneous nerve of the thigh are superficial to the deep fascia.',
        'Floor: Popliteal surface of the femur superiorly, posterior capsule of the knee and oblique popliteal ligament centrally, and popliteus fascia inferiorly.'
      ],
      relations: [
        'The tibial nerve is the most superficial of the three main central neurovascular structures and descends towards the posterior compartment of the leg.',
        'The popliteal vein lies deep to the tibial nerve and superficial to the popliteal artery in the central part of the fossa.',
        'The popliteal artery is the deepest major structure and lies close to the posterior aspect of the knee joint.',
        'The common fibular (peroneal) nerve follows the medial border of biceps femoris towards the head and neck of the fibula, where it is relatively superficial.',
        'The small saphenous vein usually pierces the popliteal fascia and drains into the popliteal vein, although its termination is variable.'
      ],
      anatomicalFeatures: [
        'The popliteal artery is the continuation of the femoral artery after it passes through the adductor hiatus.',
        'The artery ends near the lower border of popliteus by dividing into anterior tibial and posterior tibial arteries, the latter usually arising through the tibioperoneal trunk.',
        'Genicular branches of the popliteal artery contribute to the arterial anastomosis around the knee.',
        'Popliteal lymph nodes lie in the fossa, commonly along the vessels; they receive lymph from deep structures of the leg and foot and from the small saphenous territory.',
        'The fossa also contains fat, connective tissue and articular branches of nerves.'
      ]
    },
    bloodSupply: 'The popliteal artery is the main artery in the fossa. It gives off superior medial and lateral genicular arteries, inferior medial and lateral genicular arteries and a middle genicular artery, along with muscular branches. These vessels contribute to the genicular anastomosis around the knee. Near the lower border of popliteus, the artery divides into the anterior tibial artery and the posterior tibial artery, commonly through a tibioperoneal trunk. The popliteal vein receives the small saphenous vein and deep veins from the leg before continuing as the femoral vein through the adductor hiatus.',
    nerveSupply: 'The tibial nerve is the larger terminal branch of the sciatic nerve and passes centrally through the fossa before entering the posterior compartment of the leg. The common fibular (peroneal) nerve follows the medial border of biceps femoris and winds around the neck of the fibula, where it divides into superficial and deep fibular nerves. Articular branches from nerves around the knee contribute to joint innervation.',
    lymphaticDrainage: 'Popliteal lymph nodes lie along the popliteal vessels and receive lymph from deep structures of the leg and foot, as well as superficial tissues drained by the small saphenous vein. Efferent vessels pass mainly to the deep inguinal lymph nodes.',
    development: 'The popliteal fossa has no separate embryological development as a compartment. Its boundaries, vessels and nerves are established as the lower limb forms and rotates. The adult arrangement is best understood by following the hamstrings, gastrocnemius, popliteal vessels and terminal branches of the sciatic nerve.',
    appliedAnatomy: 'A Baker cyst is distension of the gastrocnemius-semimembranosus bursa and may produce a swelling in the posteromedial part of the knee. A popliteal artery aneurysm may compress the adjacent vein or tibial nerve and can compromise distal circulation. The common fibular nerve is vulnerable where it winds around the neck of the fibula; injury may weaken dorsiflexion and eversion and produce foot drop.',
    clinicalCorrelation: 'The popliteal artery is difficult to compress because it lies deep against the femur and knee capsule. The common fibular nerve is more superficial near the fibular neck and is therefore susceptible to injury in fractures or prolonged external pressure. A swelling in the popliteal fossa should not automatically be assumed to be a Baker cyst; vascular causes also need clinical assessment.',
    surfaceAnatomy: 'The popliteal fossa is most easily appreciated with the knee slightly flexed, when the hamstring tendons and gastrocnemius heads become more distinct. The popliteal pulse is palpated deeply in the central fossa with the knee flexed and the leg relaxed.',
    tables: [
      {
        title: 'Boundaries of the popliteal fossa',
        headers: ['Boundary', 'Structure'],
        rows: [
          ['Superolateral', 'Biceps femoris'],
          ['Superomedial', 'Semimembranosus and semitendinosus'],
          ['Inferolateral', 'Lateral head of gastrocnemius and plantaris'],
          ['Inferomedial', 'Medial head of gastrocnemius'],
          ['Roof', 'Skin, superficial fascia and popliteal fascia'],
          ['Floor', 'Popliteal surface of femur, posterior capsule, oblique popliteal ligament and popliteus fascia']
        ]
      },
      {
        title: 'Main contents in the central fossa',
        headers: ['From superficial to deep', 'Structure', 'Course'],
        rows: [
          ['1', 'Tibial nerve', 'Continues towards the posterior compartment of the leg'],
          ['2', 'Popliteal vein', 'Continues as the femoral vein through the adductor hiatus'],
          ['3', 'Popliteal artery', 'Divides into anterior and posterior tibial arterial pathways']
        ]
      },
      {
        title: 'Branches of the popliteal artery',
        headers: ['Group', 'Branches'],
        rows: [
          ['Genicular', 'Superior medial, superior lateral, inferior medial, inferior lateral and middle genicular arteries'],
          ['Muscular', 'Sural and other muscular branches'],
          ['Terminal', 'Anterior tibial artery and posterior tibial artery, commonly through a tibioperoneal trunk']
        ]
      }
    ],
    flowchartSteps: {
      title: 'Course of the popliteal artery',
      steps: [
        { label: 'Adductor hiatus', desc: 'The femoral artery passes through the hiatus in adductor magnus and becomes the popliteal artery.' },
        { label: 'Popliteal fossa', desc: 'The artery descends deeply behind the knee and gives off genicular and muscular branches.' },
        { label: 'Lower border of popliteus', desc: 'The artery reaches its terminal division.' },
        { label: 'Tibial arteries', desc: 'It divides into anterior tibial and posterior tibial arterial pathways.' }
      ]
    },
    mnemonics: [
      { phrase: 'Nerve, Vein, Artery', meaning: 'In the central fossa, the tibial nerve is superficial, the popliteal vein is intermediate and the popliteal artery is deepest.', concept: 'Superficial-to-deep arrangement of the main neurovascular structures.' }
    ],
    frequentlyConfused: [
      { conceptA: 'Tibial nerve', conceptB: 'Common fibular nerve', explanation: 'Both are terminal branches of the sciatic nerve. The tibial nerve passes centrally through the popliteal fossa; the common fibular nerve follows biceps femoris towards the fibular neck.' },
      { conceptA: 'Popliteal vein', conceptB: 'Popliteal artery', explanation: 'The vein is superficial to the artery in the central fossa. The artery lies deepest, close to the posterior knee capsule.' },
      { conceptA: 'Baker cyst', conceptB: 'Popliteal artery aneurysm', explanation: 'A Baker cyst is distension of a bursa, usually posteromedial to the knee. A popliteal aneurysm is a vascular dilatation and has different clinical risks; a pulsatile swelling needs prompt medical assessment.' }
    ],
    vivaQuestions: [
      { q: 'What are the boundaries of the popliteal fossa?', a: 'Biceps femoris superolaterally; semimembranosus and semitendinosus superomedially; lateral and medial heads of gastrocnemius inferolaterally and inferomedially.' },
      { q: 'What is the superficial-to-deep order of the main structures in the centre?', a: 'Tibial nerve, popliteal vein and popliteal artery.' },
      { q: 'Where does the popliteal artery begin?', a: 'It is the continuation of the femoral artery after the artery passes through the adductor hiatus.' },
      { q: 'Where does the common fibular nerve pass?', a: 'It follows the medial border of biceps femoris and winds around the neck of the fibula.' },
      { q: 'Which vein commonly drains into the popliteal vein?', a: 'The small saphenous vein, although its termination is variable.' },
      { q: 'What is a Baker cyst?', a: 'A distension of the gastrocnemius-semimembranosus bursa, usually producing a posteromedial swelling behind the knee.' }
    ],
    universityQuestions: {
      shortNotes: ['Boundaries and contents of the popliteal fossa', 'Popliteal artery and its branches', 'Tibial and common fibular nerves in the popliteal fossa', 'Applied anatomy of Baker cyst'],
      longQuestions: ['Describe the popliteal fossa under the headings: boundaries, roof, floor, contents and applied anatomy.'],
      veryShortQuestions: ['Name the deepest main structure in the popliteal fossa.', 'Which nerve winds around the neck of the fibula?', 'Name the vein that commonly drains into the popliteal vein.']
    },
    highYieldPoints: [
      'Biceps femoris forms the superolateral boundary.',
      'Semimembranosus and semitendinosus form the superomedial boundary.',
      'The tibial nerve, popliteal vein and popliteal artery lie from superficial to deep in the central fossa.',
      'The popliteal artery is the continuation of the femoral artery after the adductor hiatus.',
      'The common fibular nerve winds around the neck of the fibula.',
      'The small saphenous vein commonly drains into the popliteal vein.'
    ],
    oneMinuteRevision: [
      'Diamond-shaped space behind the knee.',
      'Boundaries: biceps femoris above laterally; semimembranosus/semitendinosus above medially; heads of gastrocnemius below.',
      'Roof: skin, superficial fascia and popliteal fascia.',
      'Floor: femur, posterior capsule, oblique popliteal ligament and popliteus fascia.',
      'Central contents superficial to deep: tibial nerve, vein, artery.',
      'Common fibular nerve winds around the fibular neck; popliteal artery divides near the lower border of popliteus.'
    ],
    relatedTopics: [
      { title: 'Femoral Triangle', slug: 'femoral-triangle' },
      { title: 'Femur', slug: 'femur' },
      { title: 'Knee Joint', slug: 'knee-joint' }
    ],
    references: [
      'B.D. Chaurasia, Human Anatomy, Volume 2: Lower Limb.',
      'Gray’s Anatomy for Students, lower limb section.',
      'Moore, Clinically Oriented Anatomy, lower limb section.'
    ],
    visualPlans: [
      { type: 'Regional anatomy', title: 'Popliteal fossa boundaries and floor', description: 'Label the hamstring tendons, gastrocnemius heads, popliteal surface of femur, posterior capsule and popliteus fascia.' },
      { type: 'Neurovascular anatomy', title: 'Contents from superficial to deep', description: 'Show the tibial nerve, popliteal vein and popliteal artery in their central arrangement; add the common fibular nerve along biceps femoris.' },
      { type: 'Clinical illustration', title: 'Baker cyst and popliteal aneurysm', description: 'Compare the typical posteromedial bursal swelling with the deeper position of the popliteal artery.' }
    ]
  }
};
