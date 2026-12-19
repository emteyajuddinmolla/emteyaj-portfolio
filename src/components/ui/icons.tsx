import {
  Database,
  Gauge,
  Globe,
  Layers,
  LayoutTemplate,
  Plug,
  Server,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { ServiceIconName, SkillCategory } from "@/types";

export const serviceIconMap = {
  globe: Globe,
  layers: Layers,
  "shopping-bag": ShoppingBag,
  plug: Plug,
  gauge: Gauge,
} satisfies Record<ServiceIconName, typeof Globe>;

export const skillIconMap = {
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  wrench: Wrench,
} satisfies Record<SkillCategory["icon"], typeof Globe>;
