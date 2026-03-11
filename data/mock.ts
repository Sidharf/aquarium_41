/**
 * Mock data for aquarium_41 — localhost only, no backend.
 */

export const MOCK_TANK = {
  name: "Coral Reef Tank",
  waterLevel: 1,
  filterOn: false,
} as const;

export const MOCK_FISH = [
  { id: "blue-1", name: "Blue", species: "bluefish", color: "#1e3a5f" },
  { id: "orange-1", name: "Nemo", species: "clownfish", color: "#ff8c42" },
] as const;

export const MOCK_PEBBLES = Array.from({ length: 12 }, (_, i) => ({
  id: `pebble-${i}`,
  x: (i % 4) * 0.3 - 0.45,
  z: Math.floor(i / 4) * 0.2 - 0.2,
  scale: 0.08 + Math.random() * 0.04,
}));

export const MOCK_PLANT = {
  position: [0.35, 0.05, -0.35] as [number, number, number],
  swaySpeed: 0.5,
} as const;

export const MOCK_SHIPWRECK = {
  title: "seabench",
  position: [-0.4, -0.15, -0.25] as [number, number, number],
} as const;
