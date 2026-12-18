import event from "../content/event.json";
const utc = (s: string) =>
  new Date(s).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
export function GET() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//OCC Canada//Events//EN",
    "BEGIN:VEVENT",
    "UID:mela-" + utc(event.start) + "@occ-can.com",
    "DTSTAMP:" + utc(new Date().toISOString()),
    "DTSTART:" + utc(event.start),
    "DTEND:" + utc(event.end),
    "SUMMARY:" + event.title[0] + " " + event.name[0],
    "LOCATION:" +
      (event.venue[0] + ", " + event.address)
        .replaceAll(",", "\\,")
        .replace(/(.{55})/g, "$1\r\n "),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  return new Response(lines.join("\r\n"), {
    headers: { "Content-Type": "text/calendar" },
  });
}
