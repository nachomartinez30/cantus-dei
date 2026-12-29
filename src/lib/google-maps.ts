type Coordinates = { latitude: number; longitude: number };

/** An existing place that the visitor picked from the search. */
export type MassPlace = Coordinates & { kind: "place"; name: string; address: string };

/** A place that only Google Maps knows: the visitor confirms it by looking at the map. */
export type GooglePlace = { kind: "google"; name: string };

/** Place of the Mass: one from the search, or where the visitor's device is. */
export type MassLocation = MassPlace | GooglePlace | (Coordinates & { kind: "coordinates" });

function toQuery(location: MassLocation) {
  // Without the state, Google may answer with a namesake from somewhere else.
  if (location.kind === "google") return encodeURIComponent(`${location.name}, Jalisco`);
  // Six decimals are about 10 cm, more than enough to find the door.
  return encodeURIComponent(`${location.latitude.toFixed(6)},${location.longitude.toFixed(6)}`);
}

/** Link that opens the place in Google Maps (documented Maps URLs, no API key). */
export function getMapsUrl(location: MassLocation) {
  return `https://www.google.com/maps/search/?api=1&query=${toQuery(location)}`;
}

/**
 * Embeddable map without an API key. Google does not document this address; if
 * it ever stops working, move to the Maps Embed API, which needs a key.
 */
export function getMapEmbedUrl(location: MassLocation) {
  return `https://www.google.com/maps?q=${toQuery(location)}&output=embed&hl=es&z=17`;
}
