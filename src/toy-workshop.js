#!/usr/bin/env node

const presents = [
  { name: 'wooden train', wrapped: true, fragile: false },
  { name: 'cocoa mug', wrapped: false, fragile: true },
  { name: 'clockwork penguin', wrapped: true, fragile: false },
];

function loadSleigh(items) {
  // TODO: Add a weight check before the sleigh becomes too heavy for the reindeer.
  return items.map((item) => ({ ...item, loaded: true }));
}

function inspectWrapping(items) {
  // FIXME: Fragile presents need more than goodwill and a single layer of tissue paper.
  return items.filter((item) => !item.wrapped);
}

function calibrateJingleBell() {
  // HACK: The bell pitch is hard-coded because the tiny oscillator schema is still in the North Pole design doc.
  return 'C-sharp, but make it festive';
}

if (require.main === module) {
  const loaded = loadSleigh(presents);
  const needsWrapping = inspectWrapping(presents);
  console.log(`Loaded ${loaded.length} presents; ${needsWrapping.length} still need wrapping.`);
  console.log(`Jingle bell calibration: ${calibrateJingleBell()}`);
}

module.exports = { loadSleigh, inspectWrapping, calibrateJingleBell };
