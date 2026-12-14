import tr1 from "@/assets/remote/box-office-2026-50-tr-1.jpg.asset.json";
import tr2 from "@/assets/remote/box-office-2026-50-tr-2.jpg.asset.json";
import tr3 from "@/assets/remote/box-office-2026-50-tr-3.jpg.asset.json";
import tr4 from "@/assets/remote/box-office-2026-50-tr-4.jpg.asset.json";
import tr5 from "@/assets/remote/box-office-2026-50-tr-5.jpg.asset.json";
import us1 from "@/assets/remote/box-office-2026-50-us-1.jpg.asset.json";
import us2 from "@/assets/remote/box-office-2026-50-us-2.jpg.asset.json";
import us3 from "@/assets/remote/box-office-2026-50-us-3.jpg.asset.json";
import us4 from "@/assets/remote/box-office-2026-50-us-4.jpg.asset.json";
import us5 from "@/assets/remote/box-office-us-1.jpg.asset.json";

export type BoxOfficeFilm = { rank: number; title: string; poster: string; gross: string; detail: string; total: string; url: string };
export type BoxOfficeChart = { id: string; title: string; market: string; period: string; note: string; source: string; sourceUrl: string; films: BoxOfficeFilm[] };

export const TURKEY_BOX_OFFICE: BoxOfficeChart = {
  id: "tr",
  title: "Türkiye Box Office",
  market: "TÜRKİYE · İLK 5",
  period: "11–13 Aralık 2026",
  note: "Son yayımlanan hafta sonu · Seyirci sıralaması",
  source: "Box Office Türkiye",
  sourceUrl: "https://boxofficeturkiye.com/hafta-sonu/detay/2026-50",
  films: [
    { rank: 1, title: "2 Aile Arasında", poster: tr1.url, gross: "\u20ba182.617.187", detail: "514.292 seyirci", total: "\u20ba622.438.952", url: "https://boxofficeturkiye.com/film/2-aile-arasinda--2018360" },
    { rank: 2, title: "Nils ve Uçan Kaz Bulutların Ötesinde", poster: tr2.url, gross: "\u20ba7.472.610", detail: "25.753 seyirci", total: "\u20ba18.646.972", url: "https://boxofficeturkiye.com/film/nils-ve-ucan-kaz-bulutlarin-otesinde--2018536" },
    { rank: 3, title: "Açlık Oyunları: Hasatta Gündoğumu", poster: tr3.url, gross: "\u20ba9.045.245", detail: "23.770 seyirci", total: "\u20ba140.073.922", url: "https://boxofficeturkiye.com/film/aclik-oyunlari-hasatta-gundogumu--2018047" },
    { rank: 4, title: "Av. Mahsun: Ben Sana İnanıyorum", poster: tr4.url, gross: "\u20ba5.474.168", detail: "17.643 seyirci", total: "\u20ba156.620.930", url: "https://boxofficeturkiye.com/film/av-mahsun-ben-sana-inaniyorum--2018513" },
    { rank: 5, title: "Aşk Tesadüfleri Sever 3", poster: tr5.url, gross: "\u20ba3.903.431", detail: "11.283 seyirci", total: "\u20ba80.690.861", url: "https://boxofficeturkiye.com/film/ask-tesadufleri-sever-3--2017532" },
  ],
};

export const HOLLYWOOD_BOX_OFFICE: BoxOfficeChart = {
  id: "us",
  title: "Hollywood Box Office",
  market: "ABD / KANADA · İLK 5",
  period: "11–13 Aralık 2026",
  note: "Hafta sonu hasılat sıralaması · Tahmini rakamlar",
  source: "The Numbers",
  sourceUrl: "https://www.the-numbers.com/box-office-chart/weekend/2026/12/11",
  films: [
    { rank: 1, title: "Zero A.D.: The Birth of Christ", poster: us1.url, gross: "$14,436,128", detail: "Hafta sonu hasılatı", total: "$14,436,128", url: "https://www.the-numbers.com/movie/Zero-A-D-The-Birth-of-Christ-(2026)" },
    { rank: 2, title: "The Hunger Games: Sunrise on the Reaping", poster: us2.url, gross: "$13,175,000", detail: "Hafta sonu hasılatı", total: "$289,855,000", url: "https://www.the-numbers.com/movie/Hunger-Games-The-Sunrise-on-the-Reaping-(2026)" },
    { rank: 3, title: "Focker In-Law", poster: us3.url, gross: "$6,000,000", detail: "Hafta sonu hasılatı", total: "$63,850,000", url: "https://www.the-numbers.com/movie/Focker-in-Law-(2026)" },
    { rank: 4, title: "Disney’s Hexed", poster: us4.url, gross: "$4,500,000", detail: "Hafta sonu hasılatı", total: "$47,836,298", url: "https://www.the-numbers.com/movie/Disneys-Hexed-(2026)" },
    { rank: 5, title: "Ebenezer", poster: us5.url, gross: "$3,575,000", detail: "Hafta sonu hasılatı", total: "$60,002,000", url: "https://www.the-numbers.com/movie/Ebenezer-(2026)" },
  ],
};
