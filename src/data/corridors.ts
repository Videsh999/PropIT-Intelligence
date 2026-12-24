import type { Corridor } from "@/lib/types";

export const corridors: Corridor[] = [
  {
    id: "south-airport",
    name: "South / Airport & Adibatla",
    shortName: "South / Airport",
    description:
      "Shamshabad–Adibatla aerospace, airport institutional, and southern ORR growth belt.",
  },
  {
    id: "west-it",
    name: "West IT Corridor (HITEC City, Financial District, Kokapet, Tellapur)",
    shortName: "West IT Corridor",
    description:
      "HITEC City, Gachibowli, Financial District, Kokapet, Tellapur, and Raidurg office-residential cluster.",
  },
  {
    id: "core-ghmc",
    name: "Core GHMC / Citywide",
    shortName: "Core GHMC",
    description:
      "Citywide policy, metro, GHMC civic works, and established Hyderabad neighbourhoods.",
  },
  {
    id: "north-west",
    name: "North-West (Miyapur)",
    shortName: "North-West",
    description:
      "Miyapur, Bachupally, Nizampet, and Chandanagar land and housing micro-markets.",
  },
  {
    id: "north-east",
    name: "North-East (Genome Valley)",
    shortName: "North-East",
    description:
      "Genome Valley life-sciences cluster and north-east Hyderabad employment corridor.",
  },
  {
    id: "outer-south-west",
    name: "Outer South-West (Chandanvelly–Hayathabad)",
    shortName: "Outer South-West",
    description:
      "Chandanvelly–Hayathabad industrial, data-centre, and power-infrastructure belt.",
  },
];

export function getCorridor(id: string) {
  return corridors.find((corridor) => corridor.id === id);
}
