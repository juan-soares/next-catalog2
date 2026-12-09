import type { MediaViewStatus } from "@/modules/[old]/media/types";

export type MediaViewUnit = {
  id: string;
  number: number;
  title: string;
  status: MediaViewStatus;
};
