import type { MassPlace } from "./google-maps";

/**
 * Photon searches OpenStreetMap as you type, without an API key. The public
 * server is meant for few searches; with a lot of traffic, change to a paid
 * service (such as Google Places) in this file.
 */
const ENDPOINT = "https://photon.komoot.io/api/";
const MAX_PLACES = 6;

/** Guadalajara and its surroundings: west, south, east, north. */
const SERVICE_AREA = [-104.1, 20.1, -102.7, 21.2];
const CITY_CENTER = { latitude: 20.6767, longitude: -103.3469 };

const WORSHIP_VALUES = ["place_of_worship", "church", "chapel", "cathedral", "basilica", "religious"];

type PhotonFeature = {
  properties: {
    name?: string;
    street?: string;
    housenumber?: string;
    district?: string;
    locality?: string;
    city?: string;
    state?: string;
    osm_value?: string;
  };
  geometry: { coordinates: [longitude: number, latitude: number] };
};

function toPlace({ properties, geometry }: PhotonFeature): MassPlace | null {
  const street = [properties.street, properties.housenumber].filter(Boolean).join(" ");
  const name = properties.name ?? street;
  if (!name) return null;

  const parts = [street, properties.district ?? properties.locality, properties.city, properties.state];
  const address = [...new Set(parts)].filter((part) => part && part !== name).join(", ");
  const [longitude, latitude] = geometry.coordinates;
  return { kind: "place", name, address, latitude, longitude };
}

function isTemple({ properties }: PhotonFeature) {
  return WORSHIP_VALUES.includes(properties.osm_value ?? "");
}

/** Existing places that match the text, temples first. */
export async function searchPlaces(query: string, signal: AbortSignal): Promise<MassPlace[]> {
  const params = new URLSearchParams({
    q: query,
    lat: String(CITY_CENTER.latitude),
    lon: String(CITY_CENTER.longitude),
    bbox: SERVICE_AREA.join(","),
    limit: "12",
  });
  const response = await fetch(`${ENDPOINT}?${params}`, { signal });
  if (!response.ok) throw new Error(`Place search failed with status ${response.status}`);

  const { features } = (await response.json()) as { features: PhotonFeature[] };
  const places = [...features]
    .sort((a, b) => Number(isTemple(b)) - Number(isTemple(a)))
    .map(toPlace)
    .filter((place) => place !== null);

  // The same place can be mapped more than once.
  const unique = new Map(places.map((place) => [`${place.name}|${place.address}`, place]));
  return [...unique.values()].slice(0, MAX_PLACES);
}
