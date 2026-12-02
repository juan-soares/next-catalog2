import { MediaView } from "../types";

export const mediasViewMock: MediaView[] = [
  {
    id: "1235",
    slug: "naruto-2020-HeHe",
    url: "/animes/naruto-2020-HeHe",

    categoryCode: "anime",
    categoryStructure: "episodic",

    info: {
      title: "Naruto",
      translatedTitle: "",
      release: {
        date: "2020-01-01",
        year: 2020,
      },
      synopsis: "",
      cover: {
        src: "/assets/medias/naruto-2020-HeHe/cover.jpg",
        alt: "Capa do anime Naruto.",
      },
      trailer: {
        src: "/assets/medias/naruto-2020-HeHe/trailer.mp4",
        type: "video/mp4",
      },
    },

    franchises: {
      main: {
        id: "123",
        slug: "naruto-anime-HaHa",
        url: "/franquias/naruto-anime-HaHa",
        title: "Naruto Anime",
        logo: {
          src: "/assets/franchises/naruto-anime-HaHa-logo.png",
          alt: "Logo da franquia Naruto Anime.",
        },
      },
      subs: [],
    },

    attributes: {
      languages: [{ id: "123", label: "Dub" }],
      genres: [{ id: "123", label: "Ação" }],
      themes: [{ id: "123", label: "Ninja" }],
      universes: [{ id: "123", label: "Naruto Anime 2020" }],
    },

    continuity: {
      previous: null,
      next: {
        id: "123",
        slug: "naruto-shippuden-2020-HeHe",
        url: "/animes/naruto-shippuden-2020-HeHe",
        title: "Naruto Shippuden",
        cover: {
          src: "/assets/medias/naruto-shippuden-2020-HeHe/cover.jpg",
          alt: "Capa do anime Naruto Shippuden.",
        },
        release: {
          date: "2020-01-01",
          year: 2020,
        },
      },
    },

    gallery: [
      {
        id: "123",
        alt: "Imagem 1 de Naruto.",
        src: "/assets/media/naruto-2020-HeHe/gallery-1.jpg",
      },
    ],

    files: [],

    details: {
      collections: {
        seasons: [
          {
            id: "asas",
            number: 1,
            title: "",
            releaseYear: 2020,
            languages: [{ id: "asa", label: "Portugues" }],
            resolutions: [{ id: "asas", label: "4k" }],
            cover: {
              src: "/assets/medias/naruto-2020-HeHe/season-1-cover.jpg",
              alt: "Capa da temporada 1 de Naruto",
            },
            synopsis: "KASKAk skaks kasajjsajs jajsjahakso  askask kask.",
            status: { acquired: false, consumed: false },
            units: [
              {
                id: "asas",
                number: 1,
                title: "Era uma vez!",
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
            id: "asas",
            number: 1,
            title: "Perdido na neve",
            releaseYear: 2020,
            languages: [{ id: "asa", label: "Portugues" }],
            resolutions: [{ id: "asas", label: "4k" }],
            cover: {
              src: "/assets/medias/naruto-2020-HeHe/ova-1-cover.jpg",
              alt: "Capa da ova 1 de Naruto",
            },
            synopsis: "KASKAk skaks kasajjsajs jajsjahakso  askask kask.",
            status: { acquired: false, consumed: false },
            units: [
              {
                id: "asas",
                number: 1,
                title: "Querido diario",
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
    },

    status: {
      acquired: false,
      consumed: false,
    },
  },
];
