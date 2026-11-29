import type { MediaTabCode, MediaTabInfo } from "@/modules/media-tab/types";
import { InfoIcon, TvIcon } from "lucide-react";

export const MEDIA_TABS_CONFIG = {
  info: {
    label: "Informações",
    param: "?tab=info",
    icon: InfoIcon,
  },

  temporadas: {
    label: "Temporadas",
    param: "?tab=temporadas",
    icon: TvIcon,
  },

  ovas: {
    label: "Ovas",
    param: "?tab=ovas",
    icon: TvIcon,
  },

  especiais: {
    label: "Especiais",
    param: "?tab=especiais",
    icon: TvIcon,
  },
} satisfies Record<MediaTabCode, MediaTabInfo>;
