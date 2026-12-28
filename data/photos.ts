import type { StaticImageData } from "next/image";
import aFrameExterior from "@/public/photos/a-frame-exterior.jpg";
import cafeAFrame from "@/public/photos/cafe-a-frame.jpg";
import cafeGlassFront from "@/public/photos/cafe-glass-front.jpg";
import executiveOffice from "@/public/photos/executive-office.jpg";
import glassPartitionRoom from "@/public/photos/glass-partition-room.jpg";
import kitchenetteWashroom from "@/public/photos/kitchenette-washroom.jpg";
import livingUnitInterior from "@/public/photos/living-unit-interior.jpg";
import officeWorkstations from "@/public/photos/office-workstations.jpg";
import shopContainerExterior from "@/public/photos/shop-container-exterior.jpg";
import washroomExterior from "@/public/photos/washroom-exterior.jpg";
import washroomFloorPlan from "@/public/photos/washroom-floor-plan.jpg";
import industrialContainer from "@/public/photos/industrial-container.jpg";
import containerClassroom from "@/public/photos/container-classroom.jpg";
import modularBuilding from "@/public/photos/modular-building.jpg";
import siteOffice from "@/public/photos/site-office.jpg";
import accommodation from "@/public/photos/accommodation-container.jpg";
import containerKitchen from "@/public/photos/container-kitchen.jpg";
import storageContainer from "@/public/photos/storage-container.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Set for drawings that must be shown whole instead of cropped. */
  contain?: boolean;
  /** AI-generated illustration, not a photo of a unit we built. */
  concept?: boolean;
};

export const photos = {
  aFrameExterior: {
    src: aFrameExterior,
    alt: "A-frame container unit with a wood-panelled front porch",
  },
  cafeAFrame: {
    src: cafeAFrame,
    alt: "A-frame café container with glass doors and warm lighting",
  },
  cafeGlassFront: {
    src: cafeGlassFront,
    alt: "Café container with a glass front, serving window and deck seating",
  },
  executiveOffice: {
    src: executiveOffice,
    alt: "Executive office inside a container, with desk, chairs and sofa",
  },
  glassPartitionRoom: {
    src: glassPartitionRoom,
    alt: "Container room behind a glass partition, with wooden flooring",
  },
  kitchenetteWashroom: {
    src: kitchenetteWashroom,
    alt: "Container kitchenette with sink and attached washroom",
  },
  livingUnitInterior: {
    src: livingUnitInterior,
    alt: "Spacious container interior with a pitched ceiling and strip lights",
  },
  officeWorkstations: {
    src: officeWorkstations,
    alt: "Office container interior with workstations and chairs",
  },
  shopContainerExterior: {
    src: shopContainerExterior,
    alt: "Blue shipping container with a glass shop front",
  },
  washroomExterior: {
    src: washroomExterior,
    alt: "Washroom container with ramp, steps and glass entrance",
  },
  washroomFloorPlan: {
    src: washroomFloorPlan,
    alt: "Floor plan of a 40 × 12 ft washroom container",
    contain: true,
  },
  industrialContainer: {
    src: industrialContainer,
    alt: "Dark grey industrial container fitted as a plant control room",
    concept: true,
  },
  containerClassroom: {
    src: containerClassroom,
    alt: "Container classroom with rows of desks and a whiteboard",
    concept: true,
  },
  modularBuilding: {
    src: modularBuilding,
    alt: "Two-storey modular building made of containers",
    concept: true,
  },
  siteOffice: {
    src: siteOffice,
    alt: "Site office container at a construction site",
    concept: true,
  },
  accommodation: {
    src: accommodation,
    alt: "Staff accommodation container in a factory yard",
    concept: true,
  },
  containerKitchen: {
    src: containerKitchen,
    alt: "Stainless steel kitchen inside a container",
    concept: true,
  },
  storageContainer: {
    src: storageContainer,
    alt: "Open storage container with metal shelving",
    concept: true,
  },
} satisfies Record<string, Photo>;
