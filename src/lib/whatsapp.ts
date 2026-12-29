import { site } from "@/config/site";
import { moments, type Moment } from "@/data/music-outline";
import { getMapsUrl, type MassLocation } from "./google-maps";
import { formatDate, formatTime, type MassSchedule } from "./schedule";

/** Chosen song id for each moment id. */
export type OutlineSelection = Record<string, string | undefined>;

/** Moments that have a song, in liturgical order. */
export function getChosenSongs(moments: Moment[], selection: OutlineSelection) {
  return moments.flatMap((moment) => {
    const song = moment.songs.find(({ id }) => id === selection[moment.id]);
    return song ? [{ moment: moment.name, song: song.title }] : [];
  });
}

type MassRequest = {
  selection: OutlineSelection;
  schedule: MassSchedule;
  location: MassLocation | null;
};

function describeSchedule({ date, time }: MassSchedule) {
  if (date && time) return ["*Fecha y hora*", `${formatDate(date)}, ${formatTime(time)}`];
  if (date) return ["*Fecha*", formatDate(date)];
  if (time) return ["*Hora*", formatTime(time)];
  return [];
}

function describeLocation(location: MassLocation) {
  const name = "name" in location ? location.name : "";
  const address = location.kind === "place" ? location.address : "";
  return ["*Ubicación*", ...[name, address].filter(Boolean), getMapsUrl(location)];
}

/** WhatsApp link: the greeting, plus whatever the visitor prepared in the guide. Asterisks are WhatsApp's bold. */
export function buildWhatsAppUrl(request?: MassRequest) {
  const chosen = request ? getChosenSongs(moments, request.selection) : [];
  const blocks = [
    [site.whatsapp.message],
    request ? describeSchedule(request.schedule) : [],
    request?.location ? describeLocation(request.location) : [],
    chosen.length > 0 ? ["*Esquema de música*", ...chosen.map(({ moment, song }) => `${moment}: ${song}`)] : [],
  ];
  const message = blocks
    .filter((lines) => lines.length > 0)
    .map((lines) => lines.join("\n"))
    .join("\n\n");

  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
