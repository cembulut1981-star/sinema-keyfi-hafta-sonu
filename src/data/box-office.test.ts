import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { TURKEY_BOX_OFFICE, HOLLYWOOD_BOX_OFFICE } from "./box-office";

describe("homepage box-office selections", () => {
  it("shows Turkey's 11–13 December top five in source order with sourced grosses", () => {
    assert.equal(TURKEY_BOX_OFFICE.period, "11–13 Aralık 2026");
    assert.deepEqual(TURKEY_BOX_OFFICE.films.map(f => f.title), ["2 Aile Arasında", "Nils ve Uçan Kaz Bulutların Ötesinde", "Açlık Oyunları: Hasatta Gündoğumu", "Av. Mahsun: Ben Sana İnanıyorum", "Aşk Tesadüfleri Sever 3"]);
    assert.deepEqual(TURKEY_BOX_OFFICE.films.map(f => f.rank), [1, 2, 3, 4, 5]);
    assert.deepEqual(TURKEY_BOX_OFFICE.films.map(f => f.gross), ["₺182.617.187", "₺7.472.610", "₺9.045.245", "₺5.474.168", "₺3.903.431"]);
  });
  it("shows Hollywood's 11–13 December top five in source order with sourced grosses", () => {
    assert.equal(HOLLYWOOD_BOX_OFFICE.period, "11–13 Aralık 2026");
    assert.deepEqual(HOLLYWOOD_BOX_OFFICE.films.map(f => f.title), ["Zero A.D.: The Birth of Christ", "The Hunger Games: Sunrise on the Reaping", "Focker In-Law", "Disney’s Hexed", "Ebenezer"]);
    assert.deepEqual(HOLLYWOOD_BOX_OFFICE.films.map(f => f.rank), [1, 2, 3, 4, 5]);
    assert.deepEqual(HOLLYWOOD_BOX_OFFICE.films.map(f => f.gross), ["$14,436,128", "$13,175,000", "$6,000,000", "$4,500,000", "$3,575,000"]);
  });
  it("keeps every poster on the site asset host", () => {
    for (const film of [...TURKEY_BOX_OFFICE.films, ...HOLLYWOOD_BOX_OFFICE.films]) {
      assert.ok(film.poster.startsWith("/__l5e/assets-v1/"));
    }
  });
});
