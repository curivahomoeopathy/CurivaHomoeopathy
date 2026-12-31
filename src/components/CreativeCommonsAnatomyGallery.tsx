import React from "react";

export interface CreativeCommonsAnatomyDiagram {
  id: string;
  title: string;
  imageUrl: string;
  altText: string;
  description: string;
  author: string;
  sourcePageUrl: string;
  license: string;
  licenseUrl: string;
  labelKey?: string[];
  educationalNote?: string;
}

/**
 * Externally authored anatomy images whose individual Commons file pages
 * identify a Creative Commons licence. Images are embedded unmodified.
 * Attribution is rendered below each image, never over or inside it.
 */
export const ANATOMY_CC_DIAGRAMS: Record<string, CreativeCommonsAnatomyDiagram[]> = {
  clavicle: [
    {
      id: "clavicle-parts-cc",
      title: "Clavicle — medial end, shaft and lateral end",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/52/Parts_Of_Clavicle.png",
      altText: "Three-dimensional clavicle model with the medial end, shaft and lateral end labelled.",
      description: "A labelled three-dimensional overview of the clavicle and its two ends.",
      author: "DrJanaOfficial",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Parts_Of_Clavicle.png",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    }
  ],
  scapula: [
    {
      id: "scapula-anatomy-cc",
      title: "Scapula — annotated three-dimensional views",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Anatomy_of_Scapula.gif",
      altText: "Animated three-dimensional scapula with annotations for its borders, angles, surfaces, spine, acromion, coracoid process and glenoid cavity.",
      description: "A rotating 3D model with annotations for the principal surfaces, borders, processes and fossae of the scapula.",
      author: "DrJanaOfficial",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Anatomy_of_Scapula.gif",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  "mammary-gland": [
    {
      id: "breast-structure-lateral-cc",
      title: "Adult breast — lateral structural view",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/42/Adult_Breast_Structure_-_Lateral_View.jpg",
      altText: "Lateral schematic of the adult breast showing skin, areola, nipple, milk ducts, developed milk glands, surrounding fat and an estrogen annotation.",
      description: "A labelled lateral view of the adult breast. The source illustration includes a hormone annotation as well as structural labels.",
      author: "Rajendra prabhune",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Adult_Breast_Structure_-_Lateral_View.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      educationalNote: "Use alongside the Curiva breast-section diagram for suspensory ligaments, retromammary space and pectoral fascia, which are not all labelled in this external image."
    }
  ],
  "brachial-plexus": [
    {
      id: "brachial-plexus-logical-cc",
      title: "Brachial plexus — roots to terminal branches",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/Brachial_Plexus_Logical_Schematic.svg",
      altText: "Hand-drawn brachial plexus schematic showing roots, trunks, divisions, cords and terminal nerves, including musculocutaneous, axillary, radial, median and ulnar nerves.",
      description: "A detailed learning schematic of the root–trunk–division–cord–terminal branch arrangement.",
      author: "Chris Talbot",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Brachial_Plexus_Logical_Schematic.svg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      educationalNote: "This is a handwritten schematic. Treat C5–T1 as the principal ventral rami forming the plexus; confirm any prefixed or postfixed contribution against your standard anatomy text."
    }
  ],
  "shoulder-joint": [
    {
      id: "shoulder-anatomy-cc",
      title: "Shoulder — bones and rotator cuff",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/45/Shoulder_anatomy.svg",
      altText: "Labelled shoulder illustration identifying the clavicle, rotator cuff, humerus, labrum and scapula.",
      description: "A labelled medical illustration of the healthy shoulder region.",
      author: "InjuryMap",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Shoulder_anatomy.svg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      educationalNote: "The image identifies major structures but is not a complete joint section; use the Curiva joint plate for the capsule and articular relationships."
    }
  ],
  "carpal-bones": [
    {
      id: "carpal-bones-cc",
      title: "Carpal bones — palmar view",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Carpal_bones.svg",
      altText: "Palmar view of the left carpus with the eight carpal bones identified by letters A to H and the radius, ulna and metacarpus identified by numbers.",
      description: "A palmar-view carpal diagram. The source file uses letter and number codes; the complete key is reproduced immediately below the image.",
      author: "Arcadian (original Carpus.png); vectorised by Mintz l; cropped by Was a bee",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Carpal_bones.svg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      labelKey: [
        "A — Scaphoid",
        "B — Lunate",
        "C — Triquetrum",
        "D — Pisiform",
        "E — Trapezium",
        "F — Trapezoid",
        "G — Capitate",
        "H — Hamate",
        "1 — Radius",
        "2 — Ulna",
        "3 — Metacarpus"
      ]
    }
  ],
  femur: [
    {
      id: "femur-long-bone-cc",
      title: "Femur — long-bone structure",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Long_Bone_%28Femur%29.png",
      altText: "Longitudinal cutaway of the femur showing the head, greater trochanter, growth plate, marrow, periosteum, articular cartilage and shaft.",
      description: "A labelled long-bone illustration using the femur to demonstrate both regional landmarks and internal structure.",
      author: "BruceBlaus (Blausen Medical Gallery)",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Long_Bone_(Femur).png",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
    }
  ],
  "knee-joint": [
    {
      id: "knee-anatomy-cc",
      title: "Knee — bones, cartilage and meniscus",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Knee_anatomy.svg",
      altText: "Labelled healthy knee joint showing femur, patella, articular cartilage, meniscus, tibia and fibula.",
      description: "A labelled anterior view of the healthy knee, highlighting the major bones and articular structures.",
      author: "InjuryMap",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Knee_anatomy.svg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  ],
  stomach: [
    {
      id: "stomach-regions-cc",
      title: "Stomach — regions and surface anatomy",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/Regions_of_stomach.svg",
      altText: "Labelled stomach diagram showing oesophagus, cardia, fundus, body, cardiac notch, angular incisure, pyloric antrum, pyloric canal, pylorus and duodenum.",
      description: "A labelled overview of the stomach's main regions and its continuity with the oesophagus and duodenum.",
      author: "Mcstrother (based on Stomach diagram.svg by Indolences)",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Regions_of_stomach.svg",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
    }
  ],
  liver: [
    {
      id: "liver-visceral-impressions-cc",
      title: "Liver — labelled visceral surface and impressions",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Labeled_Human_liver.jpg",
      altText: "Photograph of a human liver specimen labelled with gastric and oesophageal impressions, caudate and quadrate lobes, inferior vena cava groove, bare area, renal and colic impressions, gallbladder fundus, duodenal impression, ligamentum teres and ligamentum venosum.",
      description: "A labelled specimen photograph focused on the visceral surface and its impressions.",
      author: "علاء",
      sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Labeled_Human_liver.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      educationalNote: "This is a specimen photograph of the visceral surface, not a Couinaud segment map or a complete vascular/biliary diagram."
    }
  ]
};

export function getCreativeCommonsAnatomyDiagrams(topicId: string): CreativeCommonsAnatomyDiagram[] {
  return ANATOMY_CC_DIAGRAMS[topicId] ?? [];
}

export default function CreativeCommonsAnatomyGallery({ topicId }: { topicId: string }) {
  const diagrams = getCreativeCommonsAnatomyDiagrams(topicId);
  if (diagrams.length === 0) return null;

  return (
    <section className="mt-8 space-y-5" aria-labelledby="creative-commons-anatomy-title">
      <header className="rounded-3xl border border-border bg-bg-secondary/70 p-5 sm:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Openly licensed reference material</p>
        <h2 id="creative-commons-anatomy-title" className="mt-2 text-xl font-black text-text-primary">Creative Commons reference diagrams</h2>
        <p className="mt-2 max-w-3xl text-xs leading-6 text-text-secondary">
          These external illustrations supplement the original Curiva diagrams. Each image is reproduced without alteration; author, source page and licence details are provided below it.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5">
        {diagrams.map((diagram) => (
          <figure key={diagram.id} className="overflow-hidden rounded-3xl border border-border bg-bg-primary shadow-soft-sm">
            <div className="flex min-h-48 items-center justify-center bg-white p-3 sm:p-5">
              <img
                src={diagram.imageUrl}
                alt={diagram.altText}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[680px] w-auto max-w-full object-contain"
              />
            </div>
            <figcaption className="space-y-3 border-t border-border bg-bg-secondary/50 p-4 sm:p-5">
              <div>
                <h3 className="text-sm font-extrabold text-text-primary">{diagram.title}</h3>
                <p className="mt-1 text-xs leading-5 text-text-secondary">{diagram.description}</p>
              </div>

              {diagram.labelKey && (
                <div className="rounded-2xl border border-border bg-bg-primary p-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Complete label key</h4>
                  <ul className="mt-2 grid grid-cols-1 gap-x-5 gap-y-1 text-xs text-text-secondary sm:grid-cols-2">
                    {diagram.labelKey.map((label) => <li key={label}>{label}</li>)}
                  </ul>
                </div>
              )}

              {diagram.educationalNote && (
                <p className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs leading-5 text-text-secondary">
                  <strong className="text-text-primary">Study note: </strong>{diagram.educationalNote}
                </p>
              )}

              <div className="space-y-1 border-t border-border/70 pt-3 text-[11px] leading-5 text-text-secondary">
                <p><strong className="text-text-primary">Author / creator: </strong>{diagram.author}</p>
                <p><strong className="text-text-primary">Licence: </strong>{diagram.license}</p>
                <p>
                  <a href={diagram.sourcePageUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">
                    Original source page and image details
                  </a>
                  <span aria-hidden="true"> · </span>
                  <a href={diagram.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">
                    Read licence
                  </a>
                  <span aria-hidden="true"> · </span>
                  <a href={diagram.imageUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">
                    Open image file
                  </a>
                </p>
                <p className="text-[10px] text-text-tertiary">Displayed unmodified. The source page remains the authority for current file and licence details.</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
