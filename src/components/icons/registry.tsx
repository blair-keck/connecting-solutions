import type { ComponentType } from "react";
import {
  ArrowRight,
  Boxes,
  Gauge,
  GitBranch,
  Layers,
  Mail,
  Rocket,
  Workflow,
} from "lucide-react";

import type { IconName } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "./brand-icons";

type IconComponent = ComponentType<{ className?: string }>;

/** Maps the serializable icon names used in content.ts to components. */
export const icons: Record<IconName, IconComponent> = {
  Gauge,
  Boxes,
  GitBranch,
  Layers,
  Rocket,
  Workflow,
  ArrowRight,
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Mail,
};
