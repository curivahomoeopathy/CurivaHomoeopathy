export type CurivaDiagramMode =
  | "clavicle" | "bone-long" | "humerus-bone" | "radius-bone" | "ulna-bone" | "femur-bone"
  | "bone-flat" | "carpal-array" | "joint" | "shoulder-joint" | "elbow-joint" | "wrist-joint"
  | "hip-joint" | "knee-joint" | "carpal-tunnel"
  | "breast-section" | "plexus" | "nerve-course" | "arterial-tree"
  | "region-triangle" | "axilla-space" | "popliteal-diamond" | "chest-muscles" | "rotator-cuff" | "hand-nerve-map"
  | "fascia" | "abdomen-grid" | "abdomen-quadrants" | "rectus-sheath"
  | "wall-layers" | "inguinal-canal" | "inguinal-hernia" | "stomach" | "liver" | "portal-triad" | "kidney" | "renal-hilum"
  | "skeleton" | "flow" | "feedback" | "membrane" | "hemoglobin"
  | "iron-path" | "cardiac-cycle" | "pressure-volume" | "nephron"
  | "filtration" | "erythroid-stages" | "blood-groups" | "blood-compatibility" | "baroreflex"
  | "alveolus" | "oxygen-curve" | "synapse";

export interface CurivaDiagram {
  id: string;
  title: string;
  mode: CurivaDiagramMode;
  caption: string;
  labels: string[];
  drawingSteps: string[];
}

const d = (
  id: string,
  title: string,
  mode: CurivaDiagramMode,
  caption: string,
  labels: string[],
  drawingSteps: string[]
): CurivaDiagram => ({ id, title, mode, caption, labels, drawingSteps });

export const ANATOMY_DIAGRAMS: Record<string, CurivaDiagram[]> = {
  clavicle: [
    d("clavicle-views", "Clavicle: superior and inferior landmarks", "clavicle",
      "Original Curiva schematic of the S-shaped clavicle, its two ends and the principal inferior-surface markings.",
      ["Sternal (medial) end", "Acromial (lateral) end", "Medial two-thirds: convex forwards", "Lateral one-third: concave forwards", "Conoid tubercle", "Trapezoid line", "Subclavian groove"],
      ["Draw the medial and lateral curves as one continuous S-shaped shaft.", "Square the sternal end and flatten the acromial end.", "Add the conoid tubercle, trapezoid line and subclavian groove on the inferior view."]),
    d("clavicle-fracture", "Typical clavicular fracture and fragment displacement", "flow",
      "Clinical sequence highlighting the common fracture region and the main forces acting on the fragments.",
      ["Fracture near the junction of medial two-thirds and lateral one-third", "Medial fragment: sternocleidomastoid pull", "Lateral fragment: arm weight and deltoid pull", "Check nearby subclavian vessels and brachial plexus"],
      ["Mark the typical transition zone on a simple clavicle outline.", "Draw the superior pull on the medial fragment and inferior pull on the lateral fragment.", "Add a clinical note to assess neurovascular structures."])
  ],
  humerus: [
    d("humerus-landmarks", "Humerus: proximal and distal landmarks", "humerus-bone",
      "A labelled long-bone study plate for the head, tubercles, shaft markings and distal articular surfaces.",
      ["Head and anatomical neck", "Greater and lesser tubercles", "Surgical neck", "Intertubercular sulcus", "Deltoid tuberosity", "Radial groove", "Capitulum and trochlea", "Medial and lateral epicondyles"],
      ["Sketch the head, neck and upper shaft first.", "Add the tubercles, bicipital groove and deltoid tuberosity.", "Finish with the distal condylar region, fossae and epicondyles."]),
    d("humerus-nerve-relations", "Humeral fracture levels and related nerves", "nerve-course",
      "A teaching schematic linking three important humeral levels to their nearby nerves and clinical deficits.",
      ["Surgical neck — axillary nerve", "Radial groove — radial nerve", "Behind medial epicondyle — ulnar nerve", "Deltoid weakness / sensory patch", "Wrist and finger extension weakness", "Intrinsic hand weakness"],
      ["Draw the humerus as a vertical landmark axis.", "Route the axillary, radial and ulnar nerves beside their respective levels.", "Connect each vulnerable site to the characteristic deficit."])
  ],
  scapula: [
    d("scapula-surfaces", "Scapula: posterior and costal surfaces", "bone-flat",
      "Original flat-bone schematic showing the spine, fossae, glenoid region and major processes.",
      ["Spine of scapula", "Acromion", "Coracoid process", "Glenoid cavity", "Supraspinous fossa", "Infraspinous fossa", "Subscapular fossa"],
      ["Outline the triangular body with the superior and lateral borders.", "Add the spine and the two posterior fossae.", "Mark the acromion, coracoid and glenoid cavity."]),
    d("scapula-muscle-map", "Scapular muscle attachment map", "chest-muscles",
      "A simplified attachment map to help separate the rotator-cuff group from other scapular attachments.",
      ["Supraspinatus — supraspinous fossa", "Infraspinatus — infraspinous fossa", "Subscapularis — costal surface", "Teres minor — lateral border", "Deltoid — spine and acromion", "Long head of triceps — infraglenoid tubercle"],
      ["Draw the scapular body and glenoid margin.", "Shade the supraspinous, infraspinous and subscapular regions separately.", "Place muscle names beside their attachment areas."])
  ],
  radius: [
    d("radius-landmarks", "Radius: proximal and distal landmarks", "radius-bone",
      "A long-bone schematic emphasising the radial head, tuberosity, distal end and styloid process.",
      ["Head of radius", "Neck", "Radial tuberosity", "Shaft and interosseous border", "Dorsal tubercle", "Ulnar notch", "Radial styloid process"],
      ["Draw the disc-shaped head and narrow neck.", "Continue the shaft, showing its gentle lateral bow.", "Broaden the distal end and label the styloid process and ulnar notch."]),
    d("radius-colles", "Distal radius fracture: Colles pattern", "flow",
      "A clinical side-view concept diagram for the common Colles fracture displacement pattern.",
      ["Distal radius fracture", "Dorsal displacement / tilt of distal fragment", "Dinner-fork contour", "Check median nerve and distal radioulnar joint"],
      ["Draw the distal radius and carpal surface in profile.", "Show the distal fragment displaced dorsally.", "Label the deformity and important structures to assess."])
  ],
  ulna: [
    d("ulna-landmarks", "Ulna: proximal and distal landmarks", "ulna-bone",
      "A long-bone schematic for the trochlear notch, olecranon, coronoid process and distal head.",
      ["Olecranon", "Trochlear notch", "Coronoid process", "Radial notch", "Ulnar tuberosity", "Head of ulna", "Styloid process"],
      ["Form the large proximal trochlear notch between the olecranon and coronoid process.", "Continue the shaft with its interosseous border.", "Add the distal head and styloid process."]),
    d("ulna-elbow", "Proximal radioulnar and elbow relations", "joint",
      "A joint schematic showing the ulna at the elbow and its relationship with the radial head.",
      ["Trochlea of humerus with trochlear notch", "Radial head in radial notch", "Annular ligament", "Olecranon in extension", "Coronoid process in flexion"],
      ["Sketch the humeral trochlea above the trochlear notch.", "Place the radial head against the radial notch.", "Add the annular ligament around the radial head."])
  ],
  "carpal-bones": [
    d("carpal-rows", "Carpal bones: two-row arrangement", "carpal-array",
      "A palm-view layout of the eight carpal bones, arranged from the thumb side to the little-finger side.",
      ["Proximal row: scaphoid", "Proximal row: lunate", "Proximal row: triquetrum", "Pisiform: anterior to triquetrum", "Distal row: trapezium", "Distal row: trapezoid", "Distal row: capitate", "Distal row: hamate"],
      ["Draw two transverse rows of four bones.", "Label each row from lateral (radial) to medial (ulnar).", "Add the pisiform as a small anterior overlay on the triquetrum."]),
    d("carpal-tunnel", "Carpal tunnel: boundaries and contents", "carpal-tunnel",
      "A cross-sectional teaching schematic of the flexor retinaculum and structures passing through the carpal tunnel.",
      ["Flexor retinaculum", "Carpal arch", "Median nerve", "Four flexor digitorum superficialis tendons", "Four flexor digitorum profundus tendons", "Flexor pollicis longus tendon"],
      ["Draw the carpal arch as a concave tunnel floor.", "Bridge it with the flexor retinaculum.", "Place the median nerve and flexor tendons within the tunnel."])
  ],
  "mammary-gland": [
    d("breast-section", "Mammary gland: sagittal section", "breast-section",
      "Original cross-sectional schematic showing glandular tissue, ducts, supporting structures and the retromammary plane.",
      ["Skin and areola", "Nipple and lactiferous ducts", "Lobes and lobules", "Suspensory ligaments of Cooper", "Fatty stroma", "Retromammary space", "Pectoral fascia"],
      ["Draw the skin contour and nipple.", "Place glandular lobes radiating towards the nipple with ducts.", "Add suspensory ligaments and the retromammary space."]),
    d("breast-lymph", "Breast lymphatic drainage", "flow",
      "A pathway diagram centred on the major axillary drainage route and the parasternal pathway.",
      ["Subareolar lymphatic plexus", "Pectoral (anterior) axillary nodes", "Central and apical axillary nodes", "Parasternal nodes", "Posterior intercostal nodes"],
      ["Mark the breast quadrants and subareolar plexus.", "Trace the major lateral route to axillary nodes.", "Add the medial route towards parasternal nodes."])
  ],
  "brachial-plexus": [
    d("plexus-formation", "Brachial plexus: roots to terminal branches", "plexus",
      "A branch diagram showing the root–trunk–division–cord–branch sequence, with the spinal levels retained.",
      ["Roots: C5, C6, C7, C8, T1", "Upper, middle and lower trunks", "Anterior and posterior divisions", "Lateral, posterior and medial cords", "Musculocutaneous, axillary, radial, median and ulnar nerves"],
      ["Place C5–T1 roots vertically on the left.", "Join roots into three trunks, then split each into divisions.", "Recombine divisions into cords and finish with terminal branches."]),
    d("plexus-lesions", "Brachial plexus: common lesion patterns", "nerve-course",
      "A clinical map of upper-trunk and lower-trunk injury patterns; the drawing is schematic, not a dermatome chart.",
      ["Upper trunk: C5–C6", "Erb-Duchenne pattern", "Lower trunk: C8–T1", "Klumpke pattern", "Assess motor and sensory findings by examination"],
      ["Highlight the upper and lower trunk levels on the plexus.", "Draw separate arrows from each level to its lesion pattern.", "Keep clinical findings separate from the anatomical pathway."])
  ],
  "shoulder-joint": [
    d("shoulder-joint-section", "Shoulder joint: coronal section", "shoulder-joint",
      "A conceptual section showing the humeral head, glenoid, capsule and labrum.",
      ["Head of humerus", "Glenoid cavity and labrum", "Fibrous capsule", "Synovial membrane", "Articular cartilage", "Tendon of long head of biceps"],
      ["Draw the shallow glenoid and rounded humeral head.", "Add cartilage, labrum and the capsular envelope.", "Show the long-head biceps tendon within the joint capsule."]),
    d("rotator-cuff", "Rotator cuff: SITS arrangement", "rotator-cuff",
      "A simplified posterior and superior cuff map around the humeral head.",
      ["Supraspinatus", "Infraspinatus", "Teres minor", "Subscapularis", "Greater and lesser tubercles", "Subacromial bursa"],
      ["Place the humeral head centrally and the scapula behind it.", "Position the four cuff tendons around the head.", "Mark their insertions and the subacromial bursa."])
  ],
  "elbow-joint": [
    d("elbow-joint-section", "Elbow joint: articulations", "elbow-joint",
      "A teaching section of the humeroulnar and humeroradial articulations.",
      ["Humeroulnar articulation", "Humeroradial articulation", "Trochlea and trochlear notch", "Capitulum and radial head", "Joint capsule", "Ulnar collateral ligament"],
      ["Place the distal humerus above the proximal radius and ulna.", "Show the trochlea seated in the trochlear notch.", "Add the radial head and collateral ligament supports."]),
    d("elbow-carrying-angle", "Carrying angle and elbow position", "flow",
      "A comparison of the arm and forearm axes in extension, with the clinical measurement concept.",
      ["Arm axis", "Forearm axis", "Physiological valgus angle", "Compare right and left sides", "Measure with elbow extended and forearm supinated"],
      ["Draw the arm axis as a straight reference line.", "Add the forearm axis diverging laterally.", "Label the carrying angle and standard examination position."])
  ],
  "wrist-joint": [
    d("wrist-articulation", "Wrist joint: articular surfaces", "wrist-joint",
      "A simplified radiocarpal section showing the distal radius, articular disc and proximal carpal row.",
      ["Distal radius", "Articular disc", "Scaphoid", "Lunate", "Triquetrum", "Radiocarpal capsule"],
      ["Draw the distal radius and ulna at the top.", "Place the articular disc on the ulnar side.", "Position the scaphoid and lunate beneath the radius and triquetrum beneath the disc."]),
    d("wrist-movements", "Wrist movements and axes", "flow",
      "A motion map for flexion, extension, abduction (radial deviation) and adduction (ulnar deviation).",
      ["Flexion", "Extension", "Radial deviation", "Ulnar deviation", "Radiocarpal and midcarpal contributions"],
      ["Draw the neutral hand and forearm axis.", "Add paired arrows for flexion and extension.", "Add side-to-side arrows for radial and ulnar deviation."])
  ],
  axilla: [
    d("axilla-pyramid", "Axilla: boundaries of the pyramidal space", "axilla-space",
      "A regional anatomy schematic of the apex, base and four walls of the axilla.",
      ["Apex: cervicoaxillary canal", "Base: skin and axillary fascia", "Anterior wall: pectoral muscles", "Posterior wall: subscapularis, teres major and latissimus dorsi", "Medial wall: thoracic wall and serratus anterior", "Lateral wall: intertubercular sulcus"],
      ["Draw the pyramidal outline from apex to base.", "Assign the anterior, posterior, medial and lateral walls.", "Add the axillary contents within the space."]),
    d("axilla-contents", "Axilla: neurovascular contents", "arterial-tree",
      "A relationship map of the axillary artery, vein and brachial plexus cords.",
      ["Axillary artery", "Axillary vein", "Lateral cord", "Posterior cord", "Medial cord", "Long thoracic and intercostobrachial nerves"],
      ["Place the axillary artery as the central vertical reference.", "Arrange the three cords around the artery by their names.", "Add the vein and nerves while preserving their spatial relationships."])
  ],
  "axillary-artery": [
    d("axillary-artery-parts", "Axillary artery: three parts and branches", "arterial-tree",
      "A branching map arranged around pectoralis minor, the landmark that divides the artery into three parts.",
      ["First part: superior thoracic artery", "Second part: thoracoacromial trunk", "Second part: lateral thoracic artery", "Third part: subscapular artery", "Anterior circumflex humeral artery", "Posterior circumflex humeral artery"],
      ["Draw the axillary artery from the lateral border of the first rib to the lower border of teres major.", "Place pectoralis minor across it to mark the three parts.", "Add the one–two–three branch pattern."]),
    d("axillary-artery-continuity", "Subclavian-to-brachial arterial continuity", "arterial-tree",
      "A regional arterial route showing the transition points around the first rib and teres major.",
      ["Subclavian artery", "Lateral border of first rib", "Axillary artery", "Lower border of teres major", "Brachial artery"],
      ["Draw a continuous proximal-to-distal arterial pathway.", "Mark the first rib and teres major as transition landmarks.", "Label each named arterial segment."])
  ],
  "median-nerve": [
    d("median-nerve-course", "Median nerve: course through arm and hand", "nerve-course",
      "A top-to-bottom course map from the arm into the palm, including the carpal tunnel.",
      ["Formed by lateral and medial roots", "Usually no major branch in arm", "Passes between heads of pronator teres", "Enters hand through carpal tunnel", "Recurrent thenar and digital branches"],
      ["Start at the lateral and medial roots near the axillary artery.", "Trace the nerve through the cubital fossa and between pronator teres heads.", "Continue through the carpal tunnel to the palm."]),
    d("median-nerve-hand", "Median nerve: motor and sensory territories", "hand-nerve-map",
      "A functional territory guide; sensory borders and motor supply should be checked against the relevant syllabus text.",
      ["Thenar muscles via recurrent branch", "Lateral two lumbricals", "Palmar surface of lateral 3½ digits", "Distal dorsal phalanges of lateral digits", "Carpal tunnel compression"],
      ["Draw a palm outline with the thumb side on the left.", "Shade the lateral digit territory.", "Mark the thenar eminence and the recurrent motor branch."])
  ],
  "ulnar-nerve": [
    d("ulnar-nerve-course", "Ulnar nerve: course behind medial epicondyle", "nerve-course",
      "A regional course diagram from the arm to Guyon canal, emphasising the vulnerable elbow segment.",
      ["Medial cord contribution", "Behind medial epicondyle", "Between heads of flexor carpi ulnaris", "Along ulnar side of forearm", "Guyon canal at wrist"],
      ["Trace the nerve along the medial arm.", "Loop it behind the medial epicondyle.", "Continue between flexor carpi ulnaris heads towards the wrist."]),
    d("ulnar-claw", "Ulnar nerve injury: intrinsic muscle imbalance", "flow",
      "A clinical concept map linking intrinsic hand muscle weakness to the clawing posture of the medial digits.",
      ["Interossei and medial two lumbricals affected", "Loss of MCP flexion balance", "Unopposed long extensor at MCP joints", "Unopposed long flexors at IP joints", "Clawing most marked in digits 4 and 5"],
      ["Draw the ring and little fingers in a neutral posture.", "Show the MCP joints extending and IP joints flexing.", "Add the muscle imbalance responsible for the posture."])
  ],
  "radial-nerve": [
    d("radial-nerve-course", "Radial nerve: posterior arm and forearm course", "nerve-course",
      "A course map showing the radial groove and its division near the lateral elbow.",
      ["Posterior cord", "Radial groove with profunda brachii vessels", "Lateral intermuscular septum", "Anterior to lateral epicondyle", "Deep and superficial branches"],
      ["Start at the posterior cord in the axilla.", "Trace the nerve in the radial groove on the posterior humerus.", "Show its division into deep and superficial branches near the elbow."]),
    d("radial-nerve-deficit", "Radial nerve lesion: extension deficit map", "flow",
      "A clinical pathway linking lesion level to the muscles and movements that may be weakened.",
      ["High lesion: elbow, wrist and finger extension may be affected", "Spiral-groove lesion: wrist and finger extension weakness", "Posterior interosseous lesion: motor deficit without cutaneous sensory loss", "Examine wrist, finger and thumb extension"],
      ["Draw the radial nerve course with three possible lesion levels.", "Connect each level to the main motor groups supplied distally.", "Add an examination checklist rather than a single fixed deficit."])
  ],
  "pectoral-region": [
    d("pectoral-muscles", "Pectoral region: superficial muscle arrangement", "chest-muscles",
      "An anterior chest-wall schematic for pectoralis major, pectoralis minor and the clavipectoral fascia.",
      ["Pectoralis major", "Pectoralis minor", "Subclavius", "Clavipectoral fascia", "Cephalic vein in deltopectoral groove"],
      ["Outline the anterior thoracic wall and clavicle.", "Place pectoralis major superficially and pectoralis minor deep to it.", "Add subclavius, fascia and the deltopectoral groove."]),
    d("clavipectoral-fascia", "Clavipectoral fascia: structures piercing it", "fascia",
      "A layered fascia teaching plate with the principal structures traversing the clavipectoral fascia.",
      ["Cephalic vein", "Thoracoacromial vessels", "Lateral pectoral nerve", "Lymphatics from breast", "Costocoracoid membrane"],
      ["Draw the clavicle and pectoralis minor as landmarks.", "Show the fascia as a sheet between subclavius and pectoralis minor.", "Add each structure piercing the fascia."])
  ],
  "cubital-fossa": [
    d("cubital-fossa-boundaries", "Cubital fossa: boundaries and floor", "region-triangle",
      "A surface-oriented triangle showing the base, medial and lateral boundaries and deep floor.",
      ["Base: line between epicondyles", "Medial boundary: pronator teres", "Lateral boundary: brachioradialis", "Floor: brachialis and supinator", "Roof: skin, fascia and bicipital aponeurosis"],
      ["Draw the triangular outline with its base above.", "Mark pronator teres medially and brachioradialis laterally.", "Add brachialis and supinator as the floor."]),
    d("cubital-fossa-contents", "Cubital fossa: contents from lateral to medial", "arterial-tree",
      "A memory layout for the principal contents, with the median cubital vein shown superficially in the roof.",
      ["Biceps tendon", "Brachial artery and bifurcation", "Median nerve", "Radial nerve laterally", "Median cubital vein in roof"],
      ["Draw the triangle and place the biceps tendon laterally.", "Add the brachial artery and median nerve from lateral to medial.", "Show the superficial median cubital vein separately in the roof."])
  ],
  "palmar-aponeurosis": [
    d("palmar-aponeurosis", "Palmar aponeurosis: triangular arrangement", "fascia",
      "A palm diagram showing the proximal apex, distal digital slips and longitudinal fibres.",
      ["Apex: continuous with palmaris longus tendon and flexor retinaculum", "Central triangular body", "Four distal digital slips", "Vertical septa", "Deep flexor tendons and neurovascular bundles"],
      ["Draw the triangular central sheet with its apex proximal.", "Extend four digital slips towards the fingers.", "Add the vertical septa and deep structures."]),
    d("dupuytren", "Dupuytren contracture: palmar fascial cords", "flow",
      "A clinical sequence from palmar fascial thickening to flexion contracture of the affected digits.",
      ["Palmar nodule", "Longitudinal fascial cord", "Shortening of digital bands", "MCP and PIP flexion contracture", "Commonly ring and little fingers"],
      ["Sketch a palm and mark a thickened palmar nodule.", "Extend a cord towards the ring or little finger.", "Show progressive flexion at MCP and PIP joints."])
  ],
  "abdomen-overview": [
    d("abdomen-nine-regions", "Abdomen: nine-region grid", "abdomen-grid",
      "An exam-revision grid of the nine abdominal regions using two midclavicular and two horizontal planes.",
      ["Right hypochondriac", "Epigastric", "Left hypochondriac", "Right lumbar", "Umbilical", "Left lumbar", "Right iliac", "Hypogastric", "Left iliac"],
      ["Draw a rectangular abdominal outline.", "Add two vertical midclavicular lines and the subcostal and intertubercular planes.", "Label the nine regions from top row to bottom row."]),
    d("abdomen-quadrants", "Abdomen: four clinical quadrants", "abdomen-quadrants",
      "A quadrant map with the median and transumbilical planes as clinical orientation references.",
      ["Right upper quadrant", "Left upper quadrant", "Right lower quadrant", "Left lower quadrant", "Median plane", "Transumbilical plane"],
      ["Draw a simple abdominal rectangle.", "Divide it with one vertical median and one horizontal transumbilical line.", "Label the four quadrants."])
  ],
  "abdominal-wall": [
    d("abdominal-wall-layers", "Anterior abdominal wall: layers", "wall-layers",
      "A superficial-to-deep stack of the abdominal wall, including superficial fascia and peritoneum.",
      ["Skin", "Camper fatty layer", "Scarpa membranous layer", "External, internal oblique and transversus abdominis", "Transversalis fascia", "Extraperitoneal fat", "Parietal peritoneum"],
      ["Draw the wall as stacked superficial-to-deep layers.", "Separate the three flat muscle layers.", "Finish with transversalis fascia, extraperitoneal fat and peritoneum."]),
    d("rectus-sheath", "Rectus sheath: arrangement above and below arcuate line", "rectus-sheath",
      "A side-by-side schematic contrasting the aponeurotic arrangement above and below the arcuate line.",
      ["Above arcuate line: anterior and posterior sheath", "Below arcuate line: all three aponeuroses anterior", "Rectus abdominis", "Transversalis fascia posteriorly below arcuate line", "Arcuate line"],
      ["Draw two vertical cross-sections side by side.", "Place the rectus muscle centrally in both.", "Compare the posterior sheath above with the transversalis fascia below."])
  ],
  "inguinal-canal": [
    d("inguinal-canal-walls", "Inguinal canal: four walls and rings", "inguinal-canal",
      "A schematic oblique canal between the deep and superficial inguinal rings.",
      ["Anterior wall: external oblique aponeurosis", "Posterior wall: transversalis fascia", "Roof: arching internal oblique and transversus fibres", "Floor: inguinal ligament", "Deep ring and superficial ring"],
      ["Draw the inguinal ligament as the floor.", "Place the deep ring laterally and superficial ring medially.", "Add anterior, posterior and roof boundaries."]),
    d("inguinal-hernia", "Inguinal hernia: relation to inferior epigastric vessels", "inguinal-hernia",
      "A comparison of indirect and direct inguinal hernia pathways relative to the inferior epigastric vessels.",
      ["Inferior epigastric vessels", "Indirect hernia: lateral to vessels, via deep ring", "Direct hernia: medial to vessels, through Hesselbach triangle", "Hesselbach triangle boundaries"],
      ["Mark the inferior epigastric vessels first.", "Draw the indirect path entering the deep ring lateral to the vessels.", "Draw the direct bulge medial to the vessels through the posterior wall."])
  ],
  stomach: [
    d("stomach-surfaces", "Stomach: anterior and posterior orientation", "stomach",
      "An original J-shaped stomach silhouette with its regions, curvatures and openings.",
      ["Cardia", "Fundus", "Body", "Pyloric antrum and canal", "Pylorus", "Lesser and greater curvatures"],
      ["Draw the J-shaped outline and oesophageal entry.", "Add the fundus, body and pyloric part.", "Mark the lesser and greater curvatures and pylorus."]),
    d("stomach-vessels", "Stomach: arterial supply along the curvatures", "arterial-tree",
      "A vascular map of the gastric arterial arcades and short gastric vessels.",
      ["Left gastric artery", "Right gastric artery", "Left gastro-omental artery", "Right gastro-omental artery", "Short gastric arteries", "Coeliac trunk and splenic artery"],
      ["Draw the stomach outline and both curvatures.", "Place the gastric arteries along the lesser curvature.", "Add gastro-omental arcades and short gastric branches."])
  ],
  liver: [
    d("liver-surfaces", "Liver: diaphragmatic and visceral surfaces", "liver",
      "A liver silhouette with the right and left lobes and the visceral porta hepatis region.",
      ["Right lobe", "Left lobe", "Falciform ligament", "Bare area", "Porta hepatis", "Caudate and quadrate lobes"],
      ["Draw the diaphragmatic dome and inferior visceral surface.", "Separate right and left lobes using the falciform ligament landmark.", "Mark the porta hepatis and visceral lobes."]),
    d("liver-portal-triad", "Porta hepatis: portal triad and bile duct", "portal-triad",
      "A compact portal triad arrangement and hepatic venous outflow schematic.",
      ["Portal vein", "Proper hepatic artery", "Common hepatic duct / bile duct pathway", "Hepatic veins", "Inferior vena cava"],
      ["Draw the portal triad within a hepatoduodenal ligament outline.", "Keep portal vein, hepatic artery and bile duct distinct.", "Show hepatic veins draining separately towards the IVC."])
  ],
  kidneys: [
    d("kidney-section", "Kidney: longitudinal section", "kidney",
      "A kidney section showing cortex, medulla, pyramids, calyces and renal pelvis.",
      ["Renal capsule", "Cortex", "Medullary pyramids", "Renal papillae and minor calyces", "Major calyx and renal pelvis", "Ureter"],
      ["Draw the bean-shaped outline with the hilum medially.", "Add cortex and medullary pyramids.", "Join papillae to calyces, pelvis and ureter."]),
    d("kidney-hilum", "Kidney hilum and ureteric constrictions", "renal-hilum",
      "A teaching view of the renal hilum arrangement and the three common ureteric narrowing sites.",
      ["Hilum, anterior to posterior: renal vein, renal artery, pelvis", "Ureteropelvic junction", "Crossing of iliac vessels", "Ureterovesical junction"],
      ["Draw the medial renal hilum and label the anterior-to-posterior arrangement.", "Trace the ureter towards the bladder.", "Mark the three commonly described constriction sites."])
  ],
  "lower-limb-intro": [
    d("lower-limb-skeleton", "Lower limb: skeletal overview and weight transmission", "skeleton",
      "A lower-limb overview from pelvic girdle to foot, with the principal weight-bearing chain.",
      ["Hip bone", "Femur", "Patella", "Tibia and fibula", "Tarsals, metatarsals and phalanges", "Weight transmission towards foot"],
      ["Sketch the pelvic girdle and femur.", "Add the knee, tibia and fibula.", "Finish with ankle and foot bones, then trace the weight-bearing path."]),
    d("lower-limb-regions", "Lower limb: regional compartments", "flow",
      "A proximal-to-distal regional map for surface anatomy and compartment-based study.",
      ["Gluteal region", "Thigh: anterior, medial and posterior compartments", "Popliteal region", "Leg: anterior, lateral and posterior compartments", "Foot: dorsum and sole"],
      ["Draw the limb as a proximal-to-distal outline.", "Divide thigh and leg into their principal compartments.", "Label gluteal, popliteal and foot regions."])
  ],
  femur: [
    d("femur-landmarks", "Femur: proximal end, shaft and distal end", "femur-bone",
      "A long-bone study plate for the head, neck, trochanters, linea aspera and condyles.",
      ["Head and fovea capitis", "Neck", "Greater and lesser trochanters", "Intertrochanteric line and crest", "Linea aspera", "Medial and lateral condyles", "Intercondylar fossa"],
      ["Draw the head and oblique neck at the proximal end.", "Add both trochanters and the linea aspera on the shaft.", "Finish with the distal condyles and intercondylar fossa."]),
    d("femur-blood", "Femoral head: retinacular vessels and avascular necrosis risk", "arterial-tree",
      "A conceptual supply map of the femoral head and neck, emphasising retinacular vessels.",
      ["Medial circumflex femoral artery", "Retinacular branches", "Femoral head", "Neck fracture risk", "Artery of ligament of head: variable contribution"],
      ["Draw the femoral head and neck.", "Trace retinacular vessels ascending along the neck.", "Mark the potential vascular risk in intracapsular fracture."])
  ],
  "hip-joint": [
    d("hip-joint-section", "Hip joint: bony and capsular arrangement", "hip-joint",
      "A section through the acetabulum and femoral head with labrum and capsule.",
      ["Femoral head", "Acetabulum and acetabular labrum", "Articular cartilage", "Fibrous capsule", "Ligament of head of femur", "Acetabular notch and transverse ligament"],
      ["Draw the acetabular socket and femoral head.", "Add labrum and articular cartilage.", "Enclose the joint with the capsule and mark supporting ligaments."]),
    d("hip-ligaments", "Hip joint: major ligament supports", "fascia",
      "An anterior and posterior ligament map for the iliofemoral, pubofemoral and ischiofemoral ligaments.",
      ["Iliofemoral ligament", "Pubofemoral ligament", "Ischiofemoral ligament", "Circular zona orbicularis", "Capsular reinforcement"],
      ["Place the femoral head and acetabular rim centrally.", "Add the anterior Y-shaped iliofemoral ligament.", "Show pubofemoral and posterior ischiofemoral reinforcement."])
  ],
  "femoral-triangle": [
    d("femoral-triangle-boundaries", "Femoral triangle: boundaries and floor", "region-triangle",
      "A regional anatomy schematic for the base, medial and lateral boundaries and muscular floor.",
      ["Superior: inguinal ligament", "Lateral: sartorius", "Medial: adductor longus", "Floor: iliopsoas and pectineus", "Apex: where sartorius crosses adductor longus"],
      ["Draw the triangle with the inguinal ligament as its base.", "Add sartorius laterally and adductor longus medially.", "Shade iliopsoas and pectineus as the floor."]),
    d("femoral-triangle-contents", "Femoral triangle: contents and femoral sheath", "arterial-tree",
      "A lateral-to-medial contents map: femoral nerve, artery, vein and femoral canal.",
      ["Femoral nerve", "Femoral artery", "Femoral vein", "Femoral canal and lymphatics", "Femoral sheath encloses artery, vein and canal"],
      ["Mark the inguinal ligament at the top.", "Place nerve lateral to the femoral sheath, then artery, vein and canal from lateral to medial.", "Outline the sheath around artery, vein and canal only."])
  ],
  "knee-joint": [
    d("knee-joint-section", "Knee joint: menisci and cruciate ligaments", "knee-joint",
      "A conceptual superior view of tibial plateau, menisci and cruciate ligament arrangement.",
      ["Medial meniscus", "Lateral meniscus", "Anterior cruciate ligament", "Posterior cruciate ligament", "Medial and lateral tibial condyles", "Patellar ligament anteriorly"],
      ["Draw the tibial plateau and two menisci.", "Place the cruciate ligaments crossing centrally.", "Mark the anterior patellar ligament and collateral supports."]),
    d("knee-locking", "Knee locking and unlocking mechanism", "flow",
      "A movement sequence for terminal extension and popliteus-mediated unlocking.",
      ["Terminal extension", "Medial rotation of femur on fixed tibia (closed chain)", "Locked knee in standing", "Popliteus initiates unlocking", "Flexion begins"],
      ["Draw the femur over a fixed tibial plateau.", "Use a curved arrow for terminal rotation during extension.", "Add popliteus as the unlocking muscle before flexion."])
  ],
  "popliteal-fossa": [
    d("popliteal-boundaries", "Popliteal fossa: boundaries and floor", "popliteal-diamond",
      "A diamond-shaped regional map of the posterior knee.",
      ["Superolateral: biceps femoris", "Superomedial: semimembranosus and semitendinosus", "Inferolateral: lateral head of gastrocnemius and plantaris", "Inferomedial: medial head of gastrocnemius", "Floor: popliteal surface of femur, capsule and popliteus"],
      ["Draw a diamond outline behind the knee.", "Add the two hamstring boundaries above and gastrocnemius heads below.", "Show the femur, capsule and popliteus as the floor."]),
    d("popliteal-contents", "Popliteal fossa: contents from superficial to deep", "arterial-tree",
      "A depth-order schematic for the tibial nerve, popliteal vein and popliteal artery.",
      ["Tibial nerve: most superficial", "Popliteal vein: intermediate", "Popliteal artery: deepest", "Common fibular nerve along lateral boundary", "Popliteal lymph nodes and fat"],
      ["Draw the diamond and its neurovascular bundle.", "Arrange tibial nerve, vein and artery from superficial to deep.", "Place the common fibular nerve along the lateral side."])
  ]
};

export const PHYSIOLOGY_DIAGRAMS: Record<string, CurivaDiagram[]> = {
  cell_Homoeostasis: [
    d("homeostasis-feedback", "Negative feedback: sensor to effector", "feedback",
      "An original regulatory-loop diagram with a controlled variable, receptor, integrating centre and response.",
      ["Change in controlled variable", "Receptor / sensor", "Afferent signal", "Control centre", "Efferent signal and effector", "Response opposes initial change"],
      ["Start with a disturbance in the controlled variable.", "Connect receptor to the integrating centre.", "Show effector response reducing the original disturbance."]),
    d("cell-membrane-transport", "Cell membrane: transport mechanisms", "membrane",
      "A membrane teaching plate separating passive movement from ATP-dependent and coupled transport.",
      ["Phospholipid bilayer", "Simple diffusion down gradient", "Facilitated diffusion through carrier or channel", "Osmosis: water movement", "Primary active transport: ATP use", "Secondary active cotransport"],
      ["Draw the phospholipid bilayer with hydrophilic heads and hydrophobic tails.", "Add a channel and a carrier for passive transport.", "Add an ATPase and a coupled transporter for active transport."])
  ],
  hemoglobin_iron: [
    d("hemoglobin-structure", "Haemoglobin: four globin chains and four haem groups", "hemoglobin",
      "A molecular concept diagram showing the four-subunit arrangement and iron-containing haem groups.",
      ["Two alpha and two beta chains in adult HbA", "Four haem groups", "Ferrous iron (Fe2+) in each haem", "Reversible oxygen binding", "One haem binds one O2 molecule"],
      ["Arrange four globin subunits as a tetramer.", "Place one haem/Fe2+ marker within each subunit.", "Show oxygen binding as reversible at each haem."]),
    d("iron-metabolism", "Iron absorption, transport and storage", "iron-path",
      "A gut-to-marrow-to-storage pathway covering intestinal uptake and transferrin transport.",
      ["Dietary iron in duodenum", "Enterocyte uptake and ferroportin export", "Transferrin in plasma", "Bone marrow haemoglobin synthesis", "Ferritin storage in liver and macrophages", "Hepcidin regulates ferroportin"],
      ["Begin with dietary iron at the duodenal enterocyte.", "Show ferroportin export and transferrin carriage.", "Connect marrow use and ferritin storage, with hepcidin control."])
  ],
  cardiac_cycle: [
    d("cardiac-cycle-phases", "Cardiac cycle: sequence of mechanical phases", "cardiac-cycle",
      "A cycle schematic for atrial systole, ventricular systole and ventricular diastole.",
      ["Atrial systole", "Isovolumetric ventricular contraction", "Ventricular ejection", "Isovolumetric relaxation", "Rapid ventricular filling", "Reduced filling / diastasis"],
      ["Arrange the phases in chronological order around a cycle.", "Mark valve closure at the isovolumetric phases.", "Add opening of semilunar valves during ejection and AV valves during filling."]),
    d("pressure-volume-loop", "Left ventricular pressure–volume loop", "pressure-volume",
      "A simplified pressure–volume loop with filling, isovolumetric contraction, ejection and relaxation.",
      ["End-diastolic volume", "Isovolumetric contraction", "Aortic valve opens", "Ventricular ejection", "Aortic valve closes", "Isovolumetric relaxation", "End-systolic volume"],
      ["Draw pressure on the vertical axis and volume on the horizontal axis.", "Trace filling along the lower limb, then isovolumetric contraction.", "Complete ejection and isovolumetric relaxation to close the loop."])
  ],
  gfr_nephron: [
    d("nephron-pathway", "Nephron: filtration and tubular segments", "nephron",
      "A nephron pathway from glomerulus through the tubule to the collecting duct.",
      ["Glomerulus and Bowman's capsule", "Proximal convoluted tubule", "Loop of Henle: descending and ascending limbs", "Distal convoluted tubule", "Collecting duct", "Peritubular capillaries / vasa recta"],
      ["Draw the glomerulus inside Bowman's capsule.", "Trace proximal tubule, loop of Henle and distal tubule.", "Join the distal segment to a collecting duct and add surrounding vessels."]),
    d("filtration-barrier", "Glomerular filtration barrier and Starling forces", "filtration",
      "A layered barrier schematic with the pressure forces that determine net filtration.",
      ["Fenestrated glomerular endothelium", "Glomerular basement membrane", "Podocyte slit diaphragm", "Hydrostatic pressure favours filtration", "Plasma oncotic pressure opposes filtration", "Bowman's space"],
      ["Draw capillary lumen, endothelium and basement membrane in sequence.", "Add podocyte foot processes and slit diaphragm.", "Show hydrostatic and oncotic forces with opposing arrows."])
  ],
  erythropoiesis: [
    d("erythroid-stages", "Erythropoiesis: maturation sequence", "erythroid-stages",
      "An original cell-stage timeline showing decreasing cell size, nuclear condensation and reticulocyte formation.",
      ["Proerythroblast", "Basophilic erythroblast", "Polychromatophilic erythroblast", "Orthochromatic erythroblast", "Reticulocyte", "Mature erythrocyte"],
      ["Place the precursor cells in a left-to-right sequence.", "Reduce cell size and nucleus size along the sequence.", "Show nucleus extrusion before reticulocyte and mature red cell."]),
    d("erythropoietin-control", "Erythropoietin control of red cell production", "feedback",
      "A kidney–bone marrow feedback pathway in response to reduced oxygen delivery.",
      ["Reduced tissue oxygen delivery", "Renal oxygen-sensing cells", "Erythropoietin release", "Bone marrow erythroid progenitors", "Increased red cell production", "Improved oxygen-carrying capacity"],
      ["Show reduced oxygen as the trigger.", "Connect the kidney to the marrow through erythropoietin.", "Close the feedback loop through improved oxygen delivery."])
  ],
  blood_groups: [
    d("abo-antigens", "ABO blood groups: red-cell antigens and plasma antibodies", "blood-groups",
      "A matrix separating A and B antigens on red cells from the naturally occurring plasma antibodies.",
      ["Group A: A antigen; anti-B antibody", "Group B: B antigen; anti-A antibody", "Group AB: A and B antigens; no anti-A / anti-B", "Group O: neither antigen; anti-A and anti-B", "Rh D antigen determines positive / negative status"],
      ["Create four rows for A, B, AB and O.", "Place red-cell antigens in one column and plasma antibodies in another.", "Add Rh D status as a separate independent antigen system."]),
    d("abo-compatibility", "ABO red-cell transfusion compatibility", "blood-compatibility",
      "A simplified packed-red-cell compatibility matrix; crossmatching remains essential before transfusion.",
      ["O red cells: ABO-compatible with O, A, B and AB recipients", "A red cells: A and AB recipients", "B red cells: B and AB recipients", "AB red cells: AB recipients only", "Rh compatibility must also be considered"],
      ["Place donor groups on rows and recipient groups on columns.", "Mark compatible ABO red-cell combinations.", "Add a note that clinical compatibility testing is still mandatory."])
  ],
  blood_pressure: [
    d("baroreceptor-reflex", "Baroreceptor reflex: short-term blood pressure control", "baroreflex",
      "A control pathway from carotid sinus and aortic arch afferents to medullary cardiovascular centres.",
      ["Carotid sinus and aortic arch stretch receptors", "Glossopharyngeal (IX) and vagus (X) afferents", "Medullary cardiovascular centres", "Reduced sympathetic outflow", "Increased vagal influence on heart", "Heart rate and vascular resistance fall"],
      ["Place baroreceptors at carotid sinus and aortic arch.", "Connect afferents to the medulla.", "Show autonomic output changing cardiac activity and vascular tone."]),
    d("bp-determinants", "Arterial pressure: cardiac output and total peripheral resistance", "flow",
      "A factor map connecting arterial pressure to cardiac output, heart rate, stroke volume and peripheral resistance.",
      ["Mean arterial pressure", "Cardiac output = heart rate × stroke volume", "Total peripheral resistance", "Blood volume and venous return", "Arteriolar diameter"],
      ["Place mean arterial pressure as the outcome.", "Branch to cardiac output and total peripheral resistance.", "Break cardiac output into heart rate and stroke volume."])
  ],
  gas_transport: [
    d("alveolar-gas-exchange", "Alveolus and pulmonary capillary: gas exchange", "alveolus",
      "A respiratory interface diagram showing oxygen moving into blood and carbon dioxide moving into the alveolus.",
      ["Alveolar air", "Type I alveolar epithelium", "Fused basement membranes and interstitium", "Capillary endothelium", "O2 to blood", "CO2 to alveolus"],
      ["Draw an alveolus next to a capillary.", "Show the thin respiratory membrane between them.", "Add opposite arrows for oxygen and carbon dioxide diffusion."]),
    d("oxygen-dissociation-curve", "Oxygen–haemoglobin dissociation curve", "oxygen-curve",
      "A sigmoidal saturation curve with axes and the principal right-shift and left-shift influences.",
      ["PO2 on horizontal axis", "Haemoglobin saturation on vertical axis", "Sigmoid curve from cooperative binding", "Right shift: increased CO2, H+, temperature and 2,3-BPG", "Left shift: opposite changes and fetal Hb"],
      ["Draw PO2 and saturation axes.", "Sketch the sigmoidal curve with a plateau at high PO2.", "Annotate right- and left-shift factors without changing the axes."])
  ],
  neuromuscular_junction: [
    d("neuromuscular-junction", "Neuromuscular junction: synaptic transmission", "synapse",
      "A synaptic terminal, cleft and motor end-plate schematic with acetylcholine release and receptor binding.",
      ["Motor nerve action potential", "Voltage-gated Ca2+ channels", "Acetylcholine vesicles", "Synaptic cleft", "Nicotinic ACh receptors", "End-plate potential", "Acetylcholinesterase"],
      ["Draw the motor nerve terminal above the muscle end plate.", "Add vesicles, calcium entry and acetylcholine release.", "Place nicotinic receptors on the postsynaptic membrane and AChE in the cleft."]),
    d("excitation-contraction", "Excitation–contraction coupling in skeletal muscle", "flow",
      "A pathway from the end-plate potential to sarcoplasmic-reticulum calcium release and cross-bridge cycling.",
      ["Muscle action potential", "T-tubule depolarisation", "DHP receptor and ryanodine receptor coupling", "Ca2+ release from sarcoplasmic reticulum", "Troponin C binds Ca2+", "Actin–myosin cross-bridge cycling"],
      ["Start with the muscle action potential at the sarcolemma.", "Trace depolarisation into the T-tubule and calcium release from SR.", "Finish with troponin activation and cross-bridge cycling."])
  ]
};

export const getCurivaDiagrams = (subject: "anatomy" | "physiology", topicId: string): CurivaDiagram[] =>
  (subject === "anatomy" ? ANATOMY_DIAGRAMS : PHYSIOLOGY_DIAGRAMS)[topicId] ?? [];
