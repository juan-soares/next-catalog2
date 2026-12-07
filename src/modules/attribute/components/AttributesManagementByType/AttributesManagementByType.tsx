"use client";

import Link from "next/link";
import { ChevronUp, ChevronDown, PlusCircleIcon } from "lucide-react";
import type {
  AttributeTypeCode,
  AttributeView,
} from "@/modules/attribute/types";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";
import { useState } from "react";
import { AttributesManagementList } from "../AttributesManagementList";

type Props = {
  type: AttributeTypeCode;
  records: AttributeView[];
};

export function AttributesManagementByType({ type, records }: Props) {
  const { Icon, title, singularTitle } = ATTRIBUTE_TYPES_CONFIG[type];

  const [isManagementVisible, setIsManagementVisible] = useState(false);
  const toggleManagementVisibility = () =>
    setIsManagementVisible((prev) => !prev);

  return (
    <section>
      <header>
        <div>
          <h2>
            <Icon />
            {title}
          </h2>
        </div>

        <div>
          <button type="button" onClick={toggleManagementVisibility}>
            {isManagementVisible ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
      </header>

      {isManagementVisible && (
        <main>
          <div>
            <input type="search" placeholder="Pesquisar..." />
            <Link href={`/atributos/adicionar?type=${type}`}>
              <PlusCircleIcon />
              <span>Novo {singularTitle}</span>
            </Link>
          </div>

          <AttributesManagementList records={records} />
        </main>
      )}
    </section>
  );
}
