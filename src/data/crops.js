export const crops = [
  {
    id: 'rice',
    name: 'Rice',
    hindi: 'धान',
    season: 'Kharif · June to November',
    image: '/images/crops/rice.jpg',
    imageAlt: 'Healthy green rice paddy plants with water droplets in a flooded field',
    summary:
      "Bihar's main kharif crop, grown across the Gangetic plains. Standing water and humid weather make leaf diseases easy to miss until they spread.",
    concerns: ['Bacterial leaf blight', 'Rice blast', 'Brown spot'],
    watchFor:
      'Check the lower leaves and the neck of the panicle early in the morning, when symptoms are easiest to see.',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    hindi: 'गेहूं',
    season: 'Rabi · November to April',
    image: '/images/crops/wheat.jpg',
    imageAlt: 'Golden ripe wheat ears in a field with soft green stalks behind',
    summary:
      'Sown after the rice harvest, wheat covers a large share of the rabi season. Cool nights and heavy morning dew favour rust and mildew.',
    concerns: ['Yellow rust', 'Powdery mildew', 'Leaf blight'],
    watchFor:
      'Walk a diagonal path across the field and look for yellow or white powder on leaves before the flag leaf opens.',
  },
  {
    id: 'maize',
    name: 'Maize',
    hindi: 'मक्का',
    season: 'Kharif & Rabi',
    image: '/images/crops/maize.jpg',
    imageAlt: 'Tall green maize plants with a ripening corn cob in a farm field',
    summary:
      'Maize is grown for grain and fodder in many Bihar districts. Holes in the whorl and ragged leaves often point to caterpillar feeding.',
    concerns: ['Fall armyworm damage', 'Leaf blight', 'Common rust'],
    watchFor:
      'Open the central whorl of a few plants and look for fresh frass (caterpillar droppings) or window-pane feeding.',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    hindi: 'टमाटर',
    season: 'Year-round · peak in winter',
    image: '/images/crops/tomato.jpg',
    imageAlt: 'Tomato plant with ripe red tomatoes and green leaves in a small farm plot',
    summary:
      'A high-value vegetable often grown on small plots. Blights and leaf curl can move through a closely planted row within days.',
    concerns: ['Early blight', 'Late blight', 'Leaf curl virus'],
    watchFor:
      'Inspect the lowest leaves first, then the growing tip. Brown spots with yellow rings are a common early warning.',
  },
  {
    id: 'potato',
    name: 'Potato',
    hindi: 'आलू',
    season: 'Rabi · October to March',
    image: '/images/crops/potato.jpg',
    imageAlt: 'Healthy potato plants growing in loose brown soil in a farm field',
    summary:
      "A major rabi crop in Bihar's alluvial soil. In cool, wet weather late blight can damage a field within a week.",
    concerns: ['Late blight', 'Early blight', 'Leaf spot'],
    watchFor:
      'After foggy mornings or light rain, look for water-soaked patches on leaf edges that darken quickly.',
  },
]

export function getCrop(cropId) {
  return crops.find((crop) => crop.id === cropId) || null
}
