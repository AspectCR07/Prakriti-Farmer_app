'use strict';

const { stateCrops, crops, issues } = require('./data');

const has = (object, key) => typeof key === 'string' && Object.hasOwn(object, key);

function cropNote(crop, issue) {
  const { ph: [low, high], water } = crops[crop];
  const range = `${crop} grows best at a soil pH of roughly ${low.toFixed(1)} to ${high.toFixed(1)}.`;

  if (issue === 'acidic') {
    return low < 5.5
      ? `${range} It tolerates acidic soil, so do not add lime unless a test shows the pH is below that range.`
      : `${range} Aim for that range and avoid adding too much lime.`;
  }
  if (issue === 'alkaline') {
    return high < 7
      ? `${range} It is poorly suited to alkaline soil, so get local advice before planting.`
      : `${range} A reading inside that range may not need treatment.`;
  }
  if (issue === 'dry' || issue === 'drought') {
    return {
      low: `${crop} copes fairly well with limited water, but still protect it from stress at flowering.`,
      medium: `${crop} needs a moderate, steady supply of water. Do not skip irrigation at flowering.`,
      high: `${crop} needs a lot of water. If supply is unreliable, consider a less thirsty crop for this field.`,
    }[water];
  }
  if (crop === 'Rice' && (issue === 'compacted' || issue === 'hardpan')) {
    return 'Puddled rice benefits from a firm layer that holds water. Only break it up if you are switching to a dryland crop or direct-seeded rice.';
  }
  return null;
}

/** Returns advice, or null if the state, crop and issue do not go together. */
function getAdvice({ state, crop, issue } = {}) {
  if (!has(stateCrops, state) || !stateCrops[state].includes(crop) || !has(issues, issue)) {
    return null;
  }
  const { label, summary, steps } = issues[issue];
  return { state, crop, issue: label, summary, steps, cropNote: cropNote(crop, issue) };
}

module.exports = { getAdvice };
