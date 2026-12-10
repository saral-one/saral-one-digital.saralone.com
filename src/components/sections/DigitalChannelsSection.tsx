import {
  MapPin,
  Instagram,
  Facebook,
  Globe,
  Search,
  Building2,
} from "lucide-react";
import { digitalChannels, type ChannelItem } from "@/config/content";

const iconMap: Record<ChannelItem["iconName"], typeof MapPin> = {
  "map-pin": MapPin,
  instagram: Instagram,
  facebook: Facebook,
  globe: Globe,
  search: Search,
  "building-2": Building2,
};

export function DigitalChannelsSection() {
  return (
    <section
      id="features"
      aria-labelledby="digital-channels-heading"
      className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Digital Channels
          </p>
          <h2
            id="digital-channels-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            All your core digital channels in one place
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Organise your profiles, social updates, website, and local search
            presence without switching between disconnected tools.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {digitalChannels.map((channel) => {
            const Icon = iconMap[channel.iconName];
            return (
              <article
                key={channel.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_0_rgba(15,23,42,0.06)] transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {channel.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {channel.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {channel.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
