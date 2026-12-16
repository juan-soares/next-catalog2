import "server-only";
import type { ServiceResponse } from "@/shared/types";
import type {
  AttributeTypeCode,
  GroupedAttributesByType,
} from "@/modules/attribute/types";

import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";
import {
  getAttributeListView,
  getAttributesViewByType,
} from "@/modules/attribute/services";
import { ATTRIBUTE_TYPES_LIST } from "../consts";

export async function getGroupedAttributesByType(): Promise<
  ServiceResponse<GroupedAttributesByType>
> {
  const response = await getAttributeListView();

  if (!response.ok) {
    return {
      ok: false,
      message: response.message,
    };
  }

  const grouped = Object.groupBy(response.data, (attribute) => attribute.type);

  const data = Object.keys(ATTRIBUTE_TYPES_CONFIG).reduce((acc, key) => {
    const code = key as AttributeTypeCode;

    acc[code] = {
      ...ATTRIBUTE_TYPES_CONFIG[code],
      list: grouped[code] ?? [],
    };

    return acc;
  }, {} as GroupedAttributesByType);

  return {
    ok: true,
    data,
  };
}
