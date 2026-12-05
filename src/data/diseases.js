/**
 * Demonstration disease library.
 * These records power the simulated assessment shown by the demo. They are
 * general, low-risk farming observations — not a prescription or a real
 * machine-learning diagnosis.
 */
export const diseases = [
  {
    id: 'rice-blast',
    cropId: 'rice',
    name: 'Rice Blast (Leaf Blast)',
    localName: 'झुलसा रोग',
    confidence: 'medium',
    severity: 'high',
    symptoms: [
      'Spindle-shaped (boat-shaped) spots on the leaf blade',
      'Spots with pale grey centres and brown margins',
      'Several spots joining together, drying the leaf tip',
      'Blackening at the neck of the panicle in later stages',
    ],
    explanation:
      'Rice blast is a fungal disease that thrives when days are warm, nights are cool and leaves stay wet for long hours. It first shows as small boat-shaped spots. If the weather stays humid, the spots multiply and reduce the green leaf area the plant needs to fill grain.',
    nextSteps: [
      'Photograph two or three affected leaves in daylight and keep the photos for comparison.',
      'Check the same plants after 2–3 days to see whether new spots are appearing.',
      'Avoid adding extra nitrogen fertiliser until you have received advice.',
      'Show fresh leaf samples at your block agriculture office or Krishi Vigyan Kendra before spraying anything.',
    ],
    prevention: [
      'Use certified seed of a blast-tolerant variety in the next season.',
      'Avoid very dense planting so leaves dry faster after rain or dew.',
      'Keep soil moisture balanced and avoid long dry spells followed by heavy irrigation.',
      'Remove and destroy badly infected stubble after harvest instead of leaving it in the field.',
    ],
    expertNote:
      'Blast can spread to the whole field within a week in humid weather. Please confirm with an agricultural expert before any chemical treatment.',
  },
  {
    id: 'rice-blight',
    cropId: 'rice',
    name: 'Bacterial Leaf Blight',
    localName: 'जीवाणु झुलसा (पत्ती अंगमारी)',
    confidence: 'medium',
    severity: 'high',
    symptoms: [
      'Yellow to straw-coloured stripes starting at the leaf tip',
      'Wavy yellow margins running down both sides of the leaf',
      'Leaves drying from the tip towards the base',
      'Milky drops on cut leaves in very early morning hours',
    ],
    explanation:
      'Bacterial leaf blight usually appears after heavy rain and strong wind, which help the bacteria enter through leaf wounds. Leaves yellow from the tip and dry quickly. It spreads fastest in fields with standing water and high nitrogen use.',
    nextSteps: [
      'Drain excess standing water from the field where possible.',
      'Mark a few affected plants and check how fast the yellowing moves in 48 hours.',
      'Do not walk through a wet field and then into a healthy field — this spreads the bacteria.',
      'Take leaf samples to an agriculture officer for confirmation before treatment.',
    ],
    prevention: [
      'Choose resistant varieties recommended for your district.',
      'Avoid clipping seedling tips too close during transplanting.',
      'Apply nitrogen in split doses instead of one heavy application.',
      'Clean tools and boots when moving between fields.',
    ],
    expertNote:
      'Bacterial diseases do not respond to common fungicides. Misidentifying this as a fungal disease wastes money, so expert confirmation matters.',
  },
  {
    id: 'rice-brown-spot',
    cropId: 'rice',
    name: 'Brown Spot',
    localName: 'भूरा धब्बा',
    confidence: 'medium',
    severity: 'moderate',
    symptoms: [
      'Small oval brown spots scattered across the leaf',
      'Spots with a lighter centre and dark brown edge',
      'Spots mostly on older, lower leaves',
      'Grain with dark patches in severe cases',
    ],
    explanation:
      'Brown spot is often linked to weak plants — poor nutrition, drought stress or soil with low nutrients. It begins as small brown oval spots on older leaves. Healthy, well-fed plants handle it much better than stressed ones.',
    nextSteps: [
      'Note whether the spots are mainly on older lower leaves or spreading to new leaves.',
      'Check your last fertiliser application and whether the field has had drought stress.',
      'Keep the field evenly moist rather than flooding and drying it repeatedly.',
      'Ask your local agriculture officer whether a nutrient correction is needed.',
    ],
    prevention: [
      'Use good quality, treated seed for the next crop.',
      'Maintain soil organic matter with compost or green manure.',
      'Avoid nutrient deficiency, especially during the tillering stage.',
      'Remove crop residue that stayed infected after the previous harvest.',
    ],
    expertNote:
      'Because brown spot often signals plant stress, correcting nutrition and water can matter as much as any spray.',
  },
  {
    id: 'wheat-yellow-rust',
    cropId: 'wheat',
    name: 'Yellow Rust (Stripe Rust)',
    localName: 'पीला रतुआ',
    confidence: 'high',
    severity: 'high',
    symptoms: [
      'Bright yellow powder in stripes along the leaf veins',
      'Powder rubs off on fingers or clothes',
      'Yellowing and drying of upper leaves',
      'Smaller, lighter grain if the flag leaf is affected',
    ],
    explanation:
      'Yellow rust is a fungal disease that spreads by wind and appears as yellow powder in stripes on the leaf. Cool, humid weather with dew helps it multiply. Because it attacks the upper leaves that feed the grain, early action matters a lot.',
    nextSteps: [
      'Check the whole field early in the morning when dew makes the yellow stripes obvious.',
      'Record the percentage of affected leaves in a few spots so you can compare next week.',
      'Inform nearby farmers — rust spreads by wind across fields.',
      'Contact your block agriculture officer immediately for a recommended treatment plan.',
    ],
    prevention: [
      'Grow rust-resistant wheat varieties recommended for Bihar.',
      'Sow at the recommended time; very late sowing increases risk.',
      'Avoid excess nitrogen, which produces soft, susceptible leaves.',
      'Monitor weekly from the tillering stage onwards.',
    ],
    expertNote:
      'Yellow rust spreads quickly and can cut yield sharply. Expert confirmation and timely action are important; do not wait for the whole field to turn yellow.',
  },
  {
    id: 'wheat-powdery-mildew',
    cropId: 'wheat',
    name: 'Powdery Mildew',
    localName: 'चूर्णिल आसिता (सफेद फफूंद)',
    confidence: 'medium',
    severity: 'moderate',
    symptoms: [
      'White or grey powdery patches on the upper leaf surface',
      'Patches that grow and join into a white coating',
      'Leaves turning pale and drying at the edges',
      'Lower leaves affected first, then the upper canopy',
    ],
    explanation:
      'Powdery mildew is a fungal disease that looks like white powder dusted on the leaf. It develops in humid, cloudy weather and in shaded, dense crops. It reduces the leaf area that captures sunlight, so plants become weaker over time.',
    nextSteps: [
      'Check whether the white patches are dry powder (mildew) rather than wet residue.',
      'Improve airflow by removing heavily affected lower leaves where practical.',
      'Avoid overhead irrigation late in the day.',
      'Ask an agriculture officer to confirm and suggest a suitable treatment.',
    ],
    prevention: [
      'Sow at the recommended spacing to keep the canopy open.',
      'Avoid heavy nitrogen doses that produce dense, soft growth.',
      'Rotate crops so the same disease does not build up in the soil.',
      'Use varieties with good mildew tolerance where available.',
    ],
    expertNote: 'Mildew is usually manageable, but early confirmation prevents unnecessary spraying.',
  },
  {
    id: 'maize-leaf-blight',
    cropId: 'maize',
    name: 'Northern Corn Leaf Blight',
    localName: 'उत्तरी पत्ती झुलसा',
    confidence: 'medium',
    severity: 'moderate',
    symptoms: [
      'Long grey-green to tan lesions on the leaves',
      'Lesions shaped like a cigar or long ellipse',
      'Damage starting on lower leaves and moving upward',
      'Large dried patches when several lesions join',
    ],
    explanation:
      'This fungal leaf blight produces long cigar-shaped patches that start on older leaves. It favours cool, humid weather and dense crops. When the upper leaves are heavily affected, the plant produces smaller cobs.',
    nextSteps: [
      'Look at the upper leaves as well as the lower ones, and note how far up the damage reaches.',
      'Remove severely affected lower leaves only if it does not damage the plant.',
      'Avoid working in the field while leaves are wet.',
      'Ask your local agriculture officer whether a spray is justified at this stage.',
    ],
    prevention: [
      'Rotate maize with a non-cereal crop such as a pulse.',
      'Bury or remove infected crop residue after harvest.',
      'Use tolerant hybrids suited to your area.',
      'Maintain balanced nutrition and avoid overcrowding.',
    ],
    expertNote: 'Leaf blight reduces yield gradually; treatment is most useful before it reaches the upper leaves.',
  },
  {
    id: 'maize-fall-armyworm',
    cropId: 'maize',
    name: 'Fall Armyworm Damage',
    localName: 'फॉल आर्मीवर्म (सैनिक कीट)',
    confidence: 'medium',
    severity: 'high',
    symptoms: [
      'Ragged holes and window-pane feeding on young leaves',
      'Sawdust-like droppings (frass) inside the central whorl',
      'Larvae with an inverted Y mark on the head',
      'Damaged growing point leading to a dead heart',
    ],
    explanation:
      'Fall armyworm is a caterpillar that feeds inside the whorl of young maize plants. Fresh droppings and ragged holes are the clearest sign. Early stages of the crop are the most vulnerable, and heavy feeding can destroy the growing point.',
    nextSteps: [
      'Open the whorls of 10 plants in different parts of the field and count the larvae.',
      'Photograph fresh droppings and damaged leaves for your records.',
      'Hand-pick and destroy larvae on small plots where numbers are low.',
      'Contact your agriculture officer for an approved management plan — do not spray randomly.',
    ],
    prevention: [
      'Sow at the recommended time with other farmers in the area.',
      'Keep the field and bunds free of weeds that host the pest.',
      'Encourage natural enemies and avoid unnecessary broad-spectrum sprays.',
      'Inspect the crop twice a week for the first month after emergence.',
    ],
    expertNote:
      'Caterpillars hidden in the whorl are hard to reach. Ask an expert about the right stage and method before spending on any treatment.',
  },
  {
    id: 'tomato-early-blight',
    cropId: 'tomato',
    name: 'Early Blight',
    localName: 'अगेती झुलसा',
    confidence: 'medium',
    severity: 'moderate',
    symptoms: [
      'Brown circular leaf spots with faint rings',
      'Yellowing around affected areas',
      'Spots starting on older lower leaves',
      'Progressive leaf damage and early leaf drop',
    ],
    explanation:
      'Early blight is a common fungal disease of tomato. It usually begins on the oldest leaves as brown circular spots with a ringed pattern, surrounded by yellowing. Over time the plant loses leaves, fruits are exposed to sunburn, and yield drops.',
    nextSteps: [
      'Photograph affected leaves clearly so you can compare changes over the next week.',
      'Check whether the symptoms are spreading to new leaves or staying on the lower ones.',
      'Avoid unnecessary pesticide application — the wrong product wastes money.',
      'Seek expert confirmation before treatment.',
    ],
    prevention: [
      'Maintain appropriate plant spacing so leaves dry quickly.',
      'Avoid excessive leaf wetness — water at the base, not over the canopy.',
      'Remove heavily affected plant material safely, away from the field.',
      'Rotate tomato with a different crop family next season.',
    ],
    expertNote:
      'Early blight looks similar to other leaf spots. Confirmation with an expert avoids spraying for the wrong disease.',
  },
  {
    id: 'tomato-late-blight',
    cropId: 'tomato',
    name: 'Late Blight',
    localName: 'पछेती झुलसा',
    confidence: 'medium',
    severity: 'high',
    symptoms: [
      'Water-soaked grey-green patches on leaves',
      'White fungal growth on the underside in humid weather',
      'Dark brown stems and fruit with firm brown patches',
      'Rapid collapse of the plant in cool, wet weather',
    ],
    explanation:
      'Late blight is an aggressive disease that spreads fast in cool, wet weather. It appears as damp-looking patches rather than dry spots. Whole plants can collapse within days, so it needs urgent expert attention.',
    nextSteps: [
      'Act quickly — check neighbouring plants and the whole row.',
      'Remove and safely destroy clearly infected plant material in a sealed bag.',
      'Do not compost infected material near the field.',
      'Contact an agriculture officer the same day for guidance.',
    ],
    prevention: [
      'Keep good spacing and stake plants so foliage dries quickly.',
      'Water at the base early in the day and keep leaves dry overnight.',
      'Avoid growing tomato next to potato, which shares the same disease.',
      'Inspect plants after cool, foggy or rainy spells.',
    ],
    expertNote: 'Late blight can spread through a field very quickly. Prompt expert help is strongly advised.',
  },
  {
    id: 'potato-late-blight',
    cropId: 'potato',
    name: 'Late Blight',
    localName: 'पछेती झुलसा',
    confidence: 'high',
    severity: 'high',
    symptoms: [
      'Irregular water-soaked dark patches on leaf edges',
      'White fuzzy growth on leaf undersides in wet weather',
      'Dark brown lesions on stems',
      'Rapid drying and collapse of the foliage',
    ],
    explanation:
      'Potato late blight is the same disease that caused historic crop losses. It develops fastest in cool, humid weather with fog or drizzle. Dark, damp patches appear on leaves and spread quickly, and tubers can also be affected.',
    nextSteps: [
      'Inspect the field immediately after fog or rain, especially along field edges.',
      'Remove badly infected plants and destroy them away from the field.',
      'Stop overhead irrigation until the weather improves.',
      'Inform your agriculture officer urgently for a district-level advisory.',
    ],
    prevention: [
      'Use healthy, certified seed tubers.',
      'Earth up soil well so tubers are not exposed to spore wash.',
      'Avoid dense planting and keep the field well drained.',
      'Monitor daily during cool, foggy weather.',
    ],
    expertNote:
      'Late blight can destroy a potato crop within a week. Do not delay expert consultation.',
  },
  {
    id: 'potato-early-blight',
    cropId: 'potato',
    name: 'Early Blight',
    localName: 'अगेती झुलसा',
    confidence: 'medium',
    severity: 'moderate',
    symptoms: [
      'Small dark brown spots with concentric rings',
      'Spots first on older lower leaves',
      'Yellow halo around the spots',
      'Leaves drying and falling when damage is severe',
    ],
    explanation:
      'Early blight appears as brown target-like spots on older potato leaves, usually after the crop has been under stress. It develops more slowly than late blight. Good nutrition and airflow reduce its impact.',
    nextSteps: [
      'Compare the pattern with late blight — early blight shows dry ringed spots, not damp patches.',
      'Check whether plants are under nutrient or water stress.',
      'Remove the worst affected lower leaves where practical.',
      'Ask an expert to confirm before choosing any treatment.',
    ],
    prevention: [
      'Rotate with a non-solanaceous crop such as wheat or maize.',
      'Maintain balanced nutrition, especially potassium.',
      'Avoid overhead irrigation late in the day.',
      'Destroy infected crop residue after harvest.',
    ],
    expertNote: 'Early and late blight need different responses, so a confirmed diagnosis saves both money and crop.',
  },
]

export const uncertainAssessment = {
  id: 'uncertain',
  cropId: null,
  name: 'Unable to identify confidently',
  localName: 'फोटो से स्पष्ट पहचान नहीं हुई',
  confidence: 'low',
  severity: 'unknown',
  symptoms: [
    'The leaf pattern did not match the demo disease library closely enough',
    'Photo detail, focus or lighting may be limiting what can be seen',
    'No consistent symptom pattern appeared across the leaf area',
  ],
  explanation:
    'The uploaded photo could not be matched confidently against the demonstration disease library. This usually happens when the photo is blurry, too far away, taken in low light, or shows a leaf with several overlapping problems. This is not a sign that the crop is healthy.',
  nextSteps: [
    'Take a new photo in daylight, holding the phone steady about 20–30 cm from the leaf.',
    'Fill most of the frame with one affected leaf and avoid shadows.',
    'Photograph two or three different affected leaves separately.',
    'If symptoms are spreading, consult your local agriculture officer or Krishi Vigyan Kendra.',
  ],
  prevention: [
    'Keep a weekly photo record of the same plants to spot changes early.',
    'Remove severely affected leaves and dispose of them away from the field.',
    'Avoid spraying without knowing the cause — it wastes money and can harm helpful insects.',
    'Maintain balanced irrigation and nutrition to keep plants strong.',
  ],
  expertNote:
    'When the assessment is unclear, an in-person check is the safest next step. Take the plant or clear photos to an agricultural expert.',
}

export function getDiseasesForCrop(cropId) {
  return diseases.filter((disease) => disease.cropId === cropId)
}

export function getDisease(diseaseId) {
  return diseases.find((disease) => disease.id === diseaseId) || null
}
