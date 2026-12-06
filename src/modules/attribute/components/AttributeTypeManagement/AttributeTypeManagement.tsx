"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronUp, PlusCircleIcon } from "lucide-react";
import type { AttributeTypeCode } from "@/modules/attribute/types";
import { ATTRIBUTE_TYPES_CONFIG } from "@/modules/attribute/config";

type Props = {
  type: AttributeTypeCode;
  children: React.ReactNode;
};

export function AttributeTypeManagement({ type, children }: Props) {
  const { title, singularTitle, Icon } = ATTRIBUTE_TYPES_CONFIG[type];

  const [isListVisible, setIsListVisible] = useState(false);

  const toggleListVisibility = () => {
    setIsListVisible((prev) => !prev);
  };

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
          <button type="button" onClick={toggleListVisibility}>
            {isListVisible ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
      </header>

      <main>
        <div>
          <input type="search" placeholder="Pesquisar..." />
          <Link href={`/atributos/novo?type=${type}`}>
            <PlusCircleIcon />
            <span>Novo {singularTitle}</span>
          </Link>
        </div>

        {children}
      </main>
    </section>
  );
}
