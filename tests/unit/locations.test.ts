import { describe, expect, it } from "vitest";
import { getBrands, getLocations } from "@/content";
import {
  filterLocations,
  getLocationBrands,
  getLocationCities,
  locationMapForBrand,
  readLocationFilters,
  updateLocationQuery,
} from "@/lib/locations";

const brands = getBrands();
const locations = getLocations();

describe("location directory", () => {
  it("matches a brand's showroom and confirmed service centre without inferring other brands", () => {
    expect(filterLocations(locations, brands, { brand: "jetour", city: "" }).map((location) => location.id))
      .toEqual(["jetour-c1", "service-centre"]);
    expect(filterLocations(locations, brands, { brand: "byd", city: "" }).map((location) => location.id))
      .toEqual(["byd-4s"]);
  });

  it("intersects brand and city literally and keeps a valid empty result", () => {
    expect(filterLocations(locations, brands, { brand: "maxus", city: "darkhan" }).map((location) => location.id))
      .toEqual(["darkhan"]);
    expect(filterLocations(locations, brands, { brand: "jetour", city: "darkhan" })).toEqual([]);
    expect(filterLocations(locations, brands, { brand: "", city: "darkhan" }).map((location) => location.id))
      .toEqual(["darkhan"]);
  });

  it("uses language-independent city values with the supplied translated labels", () => {
    expect(getLocationCities(locations)).toEqual([
      { value: "ulaanbaatar", label: { mn: "Улаанбаатар", en: "Ulaanbaatar" } },
      { value: "darkhan", label: { mn: "Дархан", en: "Darkhan" } },
      { value: "erdenet", label: { mn: "Эрдэнэт", en: "Erdenet" } },
    ]);
  });

  it("restores valid URL state and ignores unknown values instead of hiding all locations", () => {
    expect(readLocationFilters("?city=darkhan&brand=maxus&review", locations, brands))
      .toEqual({ brand: "maxus", city: "darkhan" });
    expect(readLocationFilters("?city=unknown&brand=JETOUR", locations, brands))
      .toEqual({ brand: "", city: "" });
    expect(filterLocations(locations, brands, readLocationFilters("?city=unknown", locations, brands)))
      .toHaveLength(locations.length);
  });

  it("updates only directory query keys and clears them without losing review or referral state", () => {
    expect(updateLocationQuery("?review=1&city=darkhan&brand=maxus&utm_source=partner", { brand: "jetour", city: "ulaanbaatar" }))
      .toBe("?review=1&city=ulaanbaatar&brand=jetour&utm_source=partner");
    expect(updateLocationQuery("?review=1&city=darkhan&brand=maxus", { brand: "", city: "" }))
      .toBe("?review=1");
    expect(updateLocationQuery("?brand=jetour", { brand: "", city: "" })).toBe("");
  });

  it("sends every brand's customers to the showroom point the company confirmed", () => {
    const confirmed = {
      jetour: [47.9210074, 106.9015123],
      chery: [47.904448, 106.902714],
      byd: [47.9117408, 106.8434762],
      hongqi: [47.9281446, 106.9359515],
      bestune: [47.9279431, 106.9359527],
      "212": [47.9287372, 106.9107335],
      riddara: [47.9286682, 106.9105674],
    };
    const published = Object.keys(confirmed).map((slug) => {
      const brand = brands.find((item) => item.slug === slug)!;
      const map = locationMapForBrand(locations.find((location) => location.id === brand.location)!, slug);
      return [slug, map.precision === "pin" ? map.coordinates : map.url];
    });
    expect(Object.fromEntries(published)).toEqual(confirmed);
  });

  it("lists only published brands at a location and does not mutate supplied data", () => {
    const serviceCentre = locations.find((location) => location.id === "service-centre")!;
    const showroom = locations.find((location) => location.id === "sansar")!;
    expect(getLocationBrands(serviceCentre, brands).map((brand) => brand.slug)).toEqual(["jetour"]);
    expect(getLocationBrands(showroom, brands).map((brand) => brand.slug)).toEqual(["hongqi", "bestune", "aito"]);
    expect(getLocationBrands(serviceCentre, brands.map((brand) => ({ ...brand, published: false })))).toEqual([]);
    const before = JSON.stringify(locations);
    filterLocations(locations, brands, { brand: "maxus", city: "darkhan" });
    expect(JSON.stringify(locations)).toBe(before);
  });
});
