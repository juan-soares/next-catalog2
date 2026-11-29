import {
  CalendarDays,
  DotIcon,
  FileIcon,
  Gamepad2Icon,
  LanguagesIcon,
  PlusCircleIcon,
  Tag,
  TagsIcon,
  Tv2Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  searchParams: Promise<{
    tab?:
      | "info"
      | "temporadas"
      | "ovas"
      | "especiais"
      | "personagens"
      | "continuidade"
      | "galeria"
      | "arquivos"
      | "franquias";
    n?: string;
  }>;
};

export default async function AnimePage({ searchParams }: Props) {
  const mediaSlug = "naruto-2020-aaa";
  const { tab, n } = await searchParams;

  const currentNumber = n ? Number(n) : null;

  const midia = {
    id: "asasbasa",
    slug: "naruto-2020-aHad",
    url: "/animes/naruto-2020-aHad",

    info: {
      title: "Naruto",
      translatedTitle: "",

      release: {
        date: "01/10/2026",
        year: 2026,
      },

      synopsis:
        "Naruto acompanha a jornada de Naruto Uzumaki, um jovem ninja que sonha em se tornar Hokage, o líder e ninja mais poderoso de sua vila. Rejeitado por carregar a Raposa de Nove Caudas dentro de si, ele busca reconhecimento, amizade e força enquanto enfrenta desafios cada vez maiores.",

      cover: {
        src: "/assets/medias/naruto-2020-aHad/cover.jpg",
        alt: "Capa do do anime Naruto.",
      },
      trailer: {
        src: "/assets/medias/naruto-2020-aHad/trailer.mp4",
        type: "video/mp4",
      },
    },

    attributes: {
      languages: [{ id: "asasa", label: "Português" }],
      genres: [{ id: "asasasas", label: "Ação" }],
      gameplays: [],
      modes: [],
      themes: [
        { id: "asbRaasa", label: "Nijas" },
        { id: "asasa", label: "Japão" },
      ],
    },

    collections: {
      seasons: [
        {
          id: "aBakxs",
          number: 1,
          title: "",
          releaseYear: 2020,
          languages: [{ id: "akskas", label: "Português" }],
          resolutions: [{ id: "akskas", label: "1080p" }],
          cover: {
            url: "/assets/medias/naruto-2020-anime-aaa/cover-season1.jpg",
            alt: "Capa da temporada 1",
          },
          synopsis:
            "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti ullam sequi et hic perferendis quod, consequatur, earum aut officia, laborum in voluptate soluta nam odit facere fuga tempora quos dolor!",
          status: {
            acquired: false,
            consumed: false,
          },
          episodes: [
            {
              id: "asasa",
              number: 1,
              title: "Vamos lá!",
              status: {
                acquired: false,
                consumed: false,
              },
            },
          ],
        },
      ],
      ovas: [
        {
          id: "aBakxs",
          number: 1,
          title: "",
          releaseYear: 2020,
          languages: [{ id: "akskas", label: "Português" }],
          resolutions: [{ id: "akskas", label: "1080p" }],
          cover: {
            url: "/assets/medias/naruto-2020-anime-aaa/cover-ova1.jpg",
            alt: "Capa da temporada 1",
          },
          synopsis:
            "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti ullam sequi et hic perferendis quod, consequatur, earum aut officia, laborum in voluptate soluta nam odit facere fuga tempora quos dolor!",
          status: {
            acquired: false,
            consumed: false,
          },
          episodes: [
            {
              id: "asasa",
              number: 1,
              title: "Vamos lá!",
              status: {
                acquired: false,
                consumed: false,
              },
            },
          ],
        },
      ],
      specials: [],
    },

    characters: [
      {
        id: "asasax",
        url: "/personagens/naruto-universe-3312",
        name: "Naruto",
        codenames: [{ id: "asasa", label: "Hokagi" }],
        avatar: {
          src: "/assets/characters/naruto-3312.png",
          alt: "Avatar do personagem Naruto.",
        },
        status: { id: "acE", label: "Ativo" },
      },
    ],

    continuity: {
      previous: null,
      next: {
        id: "akassakska",
        url: "/animes/naruto-shippuden-2026-asres",
        cover: {
          src: "/assets/media/naruto-shippuden-2026-asres/cover.jpg",
          alt: "Capa do anime Naruto Shippuden",
        },
        title: "Naruto Shippuden",
        release: { year: 2026 },
      },
    },

    gallery: [
      {
        id: "aslasoas",
        src: "/assets/medias/naruto-2020-aHad/gallery-1.jpg",
        alt: "Imagem 1 do anime Naruto.",
      },
      {
        id: "aslzzsoas",
        src: "/assets/medias/naruto-2020-aHad/gallery-2.jpg",
        alt: "Imagem 2 do anime Naruto.",
      },
      {
        id: "asEEas",
        src: "/assets/medias/naruto-2020-aHad/gallery-3.jpg",
        alt: "Imagem 3 do anime Naruto.",
      },
    ],

    files: [
      {
        id: "asat",
        title: "Manual de Regras",
        src: "/assets/medias/naruto-2020-aHad/manual-de-regras.pdf",
        extension: "pdf",
      },
    ],

    franchises: {
      main: {
        id: "312asase",
        title: "Naruto",
        url: "/animes/naruto-2020-ff198",
        logo: {
          src: "/assets/franchises/naruto-2020-ff198/logo.png",
          alt: "Logotipo da franquia Naruto",
        },
      },

      subs: [
        {
          id: "312asase",
          title: "Naruto Anime 2020",
          url: "/animes/naruto-anime-2020-ff198",
          logo: {
            src: "/assets/franchises/naruto-anime-2020-ff198/logo.png",
            alt: "Logotipo da franquia Naruto Anime.",
          },
        },
      ],
    },

    status: {
      acquired: false,
      consumed: false,
    },
  };

  const {
    id,
    info,
    attributes,
    collections,
    characters,
    continuity,
    gallery,
    files,
    franchises,
    status,
  } = midia;

  return (
    <div>
      <div>
        <main>
          {tab === "personagens" && (
            <section>
              <h2>Personagens</h2>

              <Link href={`/personagens/adicionar?media=${id}`}>
                <PlusCircleIcon />
              </Link>

              {!characters.length && <p>Sem registros.</p>}

              <ul>
                {characters.map(
                  ({ id, url, avatar, name, codenames, status }) => (
                    <li key={id}>
                      <Link href={url}>
                        <Image
                          src={avatar.src}
                          alt={avatar.alt}
                          width={60}
                          height={60}
                        />

                        <div>
                          <strong>{name}</strong>
                          <p>
                            {codenames.map(({ label }) => label).join(", ")}
                          </p>
                          <div>
                            <DotIcon />
                            {status.label}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </section>
          )}

          {tab === "continuidade" && (
            <section>
              <h2>Continuidade</h2>

              <div>
                <h3>Anterior</h3>

                {continuity.previous && (
                  <article>
                    <Link href={continuity.previous.url}>
                      <Image
                        src={continuity.previous.cover.src}
                        alt={continuity.previous.cover.alt}
                        width={60}
                        height={60}
                      />

                      <h2>{continuity.previous.title}</h2>
                      <p>{continuity.previous.release.year}</p>
                    </Link>
                  </article>
                )}
              </div>

              <div>
                <h3>Sequência</h3>

                {continuity.next && (
                  <article>
                    <Link href={continuity.next.url}>
                      <Image
                        src={continuity.next.cover.src}
                        alt={continuity.next.cover.alt}
                        width={60}
                        height={60}
                      />

                      <h2>{continuity.next.title}</h2>
                      <p>{continuity.next.release.year}</p>
                    </Link>
                  </article>
                )}
              </div>
            </section>
          )}

          {tab === "franquias" && (
            <section>
              <h2>Franquias</h2>

              <div>
                <h3>Principal:</h3>

                <article>
                  <Link href={franchises.main.url}>
                    <Image
                      src={franchises.main.logo.src}
                      alt={franchises.main.logo.alt}
                      width={60}
                      height={60}
                    />
                  </Link>
                </article>
              </div>

              <div>
                <h3>Sub-Franquias:</h3>

                {franchises.subs.map((franchise) => (
                  <article key={franchise.id}>
                    <Link href={franchise.url}>
                      <Image
                        src={franchise.logo.src}
                        alt={franchise.logo.alt}
                        width={60}
                        height={60}
                      />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
