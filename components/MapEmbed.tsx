"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";

/** The Google map loads only on request, so no third-party request is made on page load. */
export function MapEmbed({ embed, link }: { embed: string; link: string }) {
  const [show, setShow] = useState(false);
  return show ? (
    <iframe src={embed} title="Map showing BLC Campus in Jaffna" className="h-[26rem] w-full border-0" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
  ) : (
    <div className="flex min-h-72 flex-col items-center justify-center gap-4 bg-mist p-6 text-center">
      <MapPin aria-hidden size={34} className="text-brand" />
      <p className="max-w-sm">Showing the map loads content from Google.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-solid" onClick={() => setShow(true)}>Show map</button>
        <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-line text-brand">Open in Google Maps</a>
      </div>
    </div>
  );
}
