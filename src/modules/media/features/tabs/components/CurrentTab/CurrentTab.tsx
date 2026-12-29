import type { TabKey } from "@/modules/media/features/tabs/types";
import type { MediaDetails } from "@/modules/media/types";
import { TabInfo } from "@/modules/media/features/tabs/components";

type Props = {
  current: TabKey;
  media: MediaDetails;
};

export function CurrentTab({ current, media }: Props) {
  switch (current) {
    case "info":
      return <TabInfo {...media} />;

    default:
      return <TabInfo {...media}/>;
  }
}
