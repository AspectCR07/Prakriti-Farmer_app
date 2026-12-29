'use strict';

const stateCrops = {
  'Andhra Pradesh': ['Groundnut', 'Sugarcane', 'Rice'],
  'Assam': ['Tea', 'Rice', 'Jute'],
  'Bihar': ['Rice', 'Maize', 'Wheat'],
  'Gujarat': ['Cotton', 'Groundnut', 'Bajra'],
  'Haryana': ['Wheat', 'Rice', 'Mustard'],
  'Karnataka': ['Millets', 'Sugarcane', 'Rice'],
  'Kerala': ['Rubber', 'Coconut', 'Tea'],
  'Madhya Pradesh': ['Soybean', 'Wheat', 'Gram'],
  'Maharashtra': ['Cotton', 'Soybean', 'Sorghum'],
  'Odisha': ['Rice', 'Coconut', 'Cashew'],
  'Punjab': ['Wheat', 'Rice', 'Maize'],
  'Rajasthan': ['Bajra', 'Wheat', 'Gram'],
  'Tamil Nadu': ['Groundnut', 'Millets', 'Cotton'],
  'Telangana': ['Cotton', 'Chilli', 'Tobacco'],
  'Uttar Pradesh': ['Wheat', 'Sugarcane', 'Rice'],
  'West Bengal': ['Tea', 'Rice', 'Jute'],
};

// Approximate preferred soil pH and relative water demand. These are broad
// guide values; varieties and local conditions differ.
const crops = {
  Bajra: { ph: [6.0, 8.0], water: 'low' },
  Cashew: { ph: [5.0, 6.5], water: 'low' },
  Chilli: { ph: [6.0, 7.0], water: 'medium' },
  Coconut: { ph: [5.2, 8.0], water: 'high' },
  Cotton: { ph: [6.0, 8.0], water: 'medium' },
  Gram: { ph: [6.0, 8.0], water: 'low' },
  Groundnut: { ph: [6.0, 7.0], water: 'medium' },
  Jute: { ph: [6.0, 7.5], water: 'high' },
  Maize: { ph: [5.8, 7.5], water: 'medium' },
  Millets: { ph: [5.5, 7.5], water: 'low' },
  Mustard: { ph: [6.0, 7.5], water: 'low' },
  Rice: { ph: [5.5, 7.0], water: 'high' },
  Rubber: { ph: [4.5, 6.0], water: 'high' },
  Sorghum: { ph: [6.0, 8.0], water: 'low' },
  Soybean: { ph: [6.0, 7.5], water: 'medium' },
  Sugarcane: { ph: [6.0, 7.5], water: 'high' },
  Tea: { ph: [4.5, 5.5], water: 'high' },
  Tobacco: { ph: [5.5, 6.5], water: 'medium' },
  Wheat: { ph: [6.0, 7.5], water: 'medium' },
};

const issues = {
  acidic: {
    label: 'Acidic soil',
    summary: 'Low pH locks up phosphorus and can release aluminium at levels that harm roots.',
    steps: [
      'Test the soil pH before treating it, and ask the lab for a lime requirement.',
      'If the pH is below the range for your crop, apply agricultural lime or dolomite at the tested rate, ideally some weeks before sowing.',
      'Add well-rotted compost or farmyard manure to buffer the soil.',
      'Limit repeated use of acid-forming fertilisers such as ammonium sulphate.',
    ],
  },
  alkaline: {
    label: 'Alkaline soil',
    summary: 'High pH makes iron, zinc and phosphorus harder for plants to take up.',
    steps: [
      'Test for pH, salinity (EC) and sodium, because the right treatment depends on the cause.',
      'If the test shows a sodic soil, apply gypsum at the tested rate and leach it with good-quality water.',
      'Work in compost or green manure such as dhaincha.',
      'Correct zinc or iron shortages if a test or leaf symptoms confirm them.',
    ],
  },
  compacted: {
    label: 'Compacted soil',
    summary: 'Squeezed pores keep out air and water, and roots stay shallow.',
    steps: [
      'Keep tractors and livestock off wet fields, and use fixed traffic lanes.',
      'Loosen the soil when it is dry enough to crumble, never when it is wet.',
      'Add organic matter every season.',
      'Rotate with deep-rooted crops or a cover crop.',
    ],
  },
  erosion: {
    label: 'Soil erosion',
    summary: 'Wind and running water carry away the fertile top layer.',
    steps: [
      'Plough and plant along the contour, not down the slope.',
      'Keep the ground covered with mulch, crop residue or a cover crop.',
      'Build bunds or plant grass strips to slow running water.',
      'Plant a windbreak along exposed edges of the field.',
    ],
  },
  dry: {
    label: 'Dry soil',
    summary: 'The root zone is losing water faster than it is being replaced.',
    steps: [
      'Check moisture at root depth before irrigating, not only at the surface.',
      'Water in the early morning or evening to cut evaporation.',
      'Spread straw or crop-residue mulch between rows.',
      'Use drip or sprinkler irrigation where it suits the crop.',
    ],
  },
  nutrient: {
    label: 'Nutrient-poor soil',
    summary: 'The soil cannot supply enough of one or more nutrients for healthy growth.',
    steps: [
      'Get a soil test or Soil Health Card so that you only add what is missing.',
      'Apply compost, farmyard manure or vermicompost before planting.',
      'Split nitrogen into several doses instead of one large application.',
      'Rotate with legumes, which add nitrogen to the soil.',
    ],
  },
  weeds: {
    label: 'Weed-infested soil',
    summary: 'Weeds compete for light, water and nutrients, most of all early in the season.',
    steps: [
      'Weed early, before the crop canopy closes and before weeds set seed.',
      'Use a stale seedbed: let weeds sprout, remove them, then sow.',
      'Mulch between rows and rotate crops to break weed cycles.',
      'If you need a herbicide, use one registered for your crop and follow the label.',
    ],
  },
  drought: {
    label: 'Drought-prone soil',
    summary: 'The field regularly runs short of water during the season.',
    steps: [
      'Choose short-duration or drought-tolerant varieties.',
      'Harvest rainwater in farm ponds or behind bunds.',
      'Save irrigation for critical stages such as flowering and grain filling.',
      'Build up organic matter so that the soil holds more water.',
    ],
  },
  hardpan: {
    label: 'Hardpan soil',
    summary: 'A dense layer below the surface blocks roots and drainage.',
    steps: [
      'Dig a small pit or push in a rod to find how deep the layer is.',
      'Break it with a chisel plough or subsoiler while the soil is dry.',
      'Vary ploughing depth from year to year so that the layer does not re-form.',
      'Follow with deep-rooted crops to keep the channels open.',
    ],
  },
  cracked: {
    label: 'Cracked surface',
    summary: 'Clay-rich soil shrinks as it dries, which opens cracks and can tear roots.',
    steps: [
      'Irrigate lightly and regularly so that the soil does not dry out fully.',
      'Mulch the surface to slow drying.',
      'Hoe shallowly between rows to close cracks.',
      'Add organic matter to improve the soil structure.',
    ],
  },
};

const diseases = [
  {
    name: 'Downy Mildew',
    image: 'downy-mildew.jpg',
    alt: 'Grape leaf with a yellow downy mildew patch',
    description: 'Downy mildew is caused by fungus-like organisms called oomycetes. It spreads through airborne spores and thrives when leaves stay wet for long periods. Look for pale or yellow patches on top of the leaf and fuzzy growth underneath.',
    action: 'Improve airflow, avoid wetting the leaves and remove infected plant debris.',
  },
  {
    name: 'Fusarium Wilt',
    image: 'fusarium-wilt.jpg',
    alt: 'Banana plant with dead, hanging leaves from Fusarium wilt',
    description: 'Fusarium wilt is caused by a soil-borne fungus that blocks the water-carrying vessels of the plant. Leaves yellow and wilt, often on one side first, and the plant may die. The fungus can survive in soil for years.',
    action: 'Plant resistant varieties, use clean seedlings, rotate crops and clean tools.',
  },
  {
    name: 'Mosaic Virus',
    image: 'mosaic-virus.jpg',
    alt: 'Cucumber leaves with yellow and green mosaic mottling',
    description: 'Mosaic viruses cause mottled light and dark green patterns on leaves, along with stunted growth and lower yields. Depending on the virus, they spread through insects such as aphids, infected seed, or handling and tools.',
    action: 'There is no cure. Remove infected plants, control insect carriers and use virus-free seed.',
  },
  {
    name: 'Nematodes',
    image: 'nematodes.jpg',
    alt: 'Tomato roots with galls caused by root-knot nematodes',
    description: 'Nematodes are microscopic worms. Many are harmless or helpful, but parasitic kinds attack roots, which leads to stunting, wilting and lower yields. Root-knot nematodes leave visible swellings, called galls, on the roots.',
    action: 'Rotate with non-host crops, solarise the soil in summer and use resistant varieties.',
  },
  {
    name: 'Powdery Mildew',
    image: 'powdery-mildew.jpg',
    alt: 'Melon leaves covered in white powdery mildew',
    description: 'Powdery mildew is a fungal disease that leaves a white, powdery coating on leaves, stems and buds. It does not need wet leaves to infect, and favours warm days, humid air and crowded, shaded plants.',
    action: 'Space and prune plants for airflow, remove infected leaves and treat early if it spreads.',
  },
  {
    name: 'Black Spot',
    image: 'black-spot.jpg',
    alt: 'Rose leaf with black spot',
    description: 'Black spot is a fungal disease best known on roses. Dark spots with feathery edges appear on the leaves, which then turn yellow and drop. It spreads when water splashes spores onto wet leaves.',
    action: 'Water at the base, clear fallen leaves and prune for good airflow.',
  },
];

module.exports = { stateCrops, crops, issues, diseases };
