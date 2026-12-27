import React from "react"
import {
  Clock,
  Calendar,
  Users,
  MapPin,
  MoreHorizontal,
} from "lucide-react"
import Image from "next/image"
import Markdown from "react-markdown"
import Link from "next/link"
import { Event } from "@/app/types/eventList"
import { Label } from "@radix-ui/react-label"

const EventCard = ({ event }: { event: Event }) => {
  return (
    <Link
      href={`/events/${event.id}`}
      className="flex w-full flex-col overflow-hidden rounded-lg border-2 border-slate-300 bg-white font-stack-sans-text transition-shadow duration-200  lg:flex-row"
    >
      <div className="relative flex aspect-square w-full bg-gray-100 border-b-2 border-slate-300 sm:aspect-video lg:aspect-square lg:w-64 lg:shrink-0 lg:border-r-2 lg:border-b-0 xl:w-1/5">
        <Image
          src={event.logo_link || "/placeholder-event.png"}
          alt={event.event_name}
          width={1000}
          height={1000}
          className="w-full h-full object-fill"
          draggable={false}
          unoptimized
        />
      </div>

      <div className="flex flex-1 flex-col">
        <div className="p-3 pb-2 sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <div className="flex gap-2 flex-col flex-1 min-w-0">
              <h1 className="truncate text-lg font-black text-black sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl">
                {event.event_name}
              </h1>
              <div className="flex gap-2 sm:gap-4 uppercase text-xs text-slate-600 flex-wrap">
                <Label className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-md border-2 whitespace-nowrap">{event.cc_name}</Label>
                <Label className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-md border-2 whitespace-nowrap">{event.event_type}</Label>
              </div>
            </div>
            <div className="lg:flex gap-1 shrink-0 hidden">
              <button className="uppercase rounded-lg font-semibold px-4 py-2 sm:px-6 sm:py-3 bg-primary-s shadow-lg shadow-primary-dark-s text-white flex items-center font-ibm-plex-mono text-xs sm:text-sm">
                <span className="mr-2">details</span>
                <Image src="/assets/left-arrow.png" alt="left arrow" width={20} height={20} className="w-2 h-fit" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-3 sm:p-4 pt-0 sm:pt-0">
          <div className="line-clamp-2 text-xs sm:text-sm leading-relaxed font-light">
            <Markdown>{event.description}</Markdown>
          </div>
        </div>

        <div className="grid grid-cols-2 text-xs sm:text-sm tracking-wide uppercase lg:grid-cols-4 font-ibm-plex-mono bg-slate-100 text-slate-700 border-t-2 border-slate-300">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-r border-b border-slate-300 lg:border-b-0">
            <Calendar size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
            <span className="truncate">
              {new Date(event.start_date).getFullYear() === 2030 ? (
                "TBA"
              ) : (
                <>
                  {new Date(event.start_date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  })}{" "}
                  -{" "}
                  {new Date(event.end_date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  })}
                </>
              )}
            </span>
          </div>

          <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-b border-slate-300 lg:border-r lg:border-b-0">
            <Clock size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
            <span className="truncate">
              {new Date(event.start_date).getFullYear() === 2030 ? (
                "TBA"
              ) : (
                <>
                  {new Date(`${event.start_date}T${event.start_time}`).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}{" "}
                  -{" "}
                  {new Date(`${event.end_date}T${event.end_time}`).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </>
              )}
            </span>
          </div>

          <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-r border-slate-300 lg:border-r lg:border-b-0">
            <Users size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
            <span className="truncate">{event.team_size || "N/A"}</span>
          </div>

          <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3">
            <MapPin size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default EventCard