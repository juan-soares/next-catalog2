import type { FranchiseView } from "@/modules/franchise/types";
import type { TabKey } from "@/modules/media/features/tabs/types";
import type { MediaDetails } from "@/modules/media/types";
import { TabInfo } from "@/modules/media/features/tabs/components";

type Props = {
  current: TabKey;
  media: MediaDetails;
  franchises: FranchiseView[];
};

export function CurrentTab({ current, media, franchises }: Props) {
  switch (current) {
    case "info":
      return <TabInfo {...media} franchises={franchises} />;

    default:
      return <TabInfo {...media} franchises={franchises} />;
  }
}
