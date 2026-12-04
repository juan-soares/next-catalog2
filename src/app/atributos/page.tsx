import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  LanguagesIcon,
  Pencil,
  PlusCircleIcon,
  Trash2Icon,
} from "lucide-react";

export default async function AttributesPage() {
  const attributesManagementList = [
    {
      type: "language",
      title: "Idiomas",
      singularlabel: "Idioma",
      Icon: LanguagesIcon,
      records: [
        {
          id: "123",
          label: "PT-BR",
          description: "Portugues",
        },
      ],
    },
  ];

  return (
    <div>
      <h1>Atributos</h1>

      {attributesManagementList.map(
        ({ type, title, singularlabel, Icon, records }) => (
          <section key={type}>
            <header>
              <div>
                <h2>
                  <Icon />
                  {title}
                </h2>
              </div>

              <div>
                <span>{records.length} registros</span>

                <button type="button">
                  <ChevronDown />
                  <ChevronUp />
                </button>
              </div>
            </header>

            <main>
              <div>
                <input type="search" placeholder="Pesquisar..." />
                <Link href={`/atributos/novo?type=${type}`}>
                  <PlusCircleIcon />
                  <span>Novo {singularlabel}</span>
                </Link>
              </div>

              {!records.length && <p>Sem registros.</p>}

              <ul>
                {records.map(({ id, label, description }) => (
                  <li key={id}>
                    <div>
                      <strong>{label}</strong>
                      <p>{description}</p>
                    </div>

                    <div>
                      <Link href={`/atributos/editar/${id}`}>
                        <Pencil />
                      </Link>

                      <button>
                        <Trash2Icon />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </main>
          </section>
        ),
      )}
    </div>
  );
}
