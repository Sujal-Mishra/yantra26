import { EventDetail } from "@/app/types/eventDetail"
import Image from "next/image"
import { Label } from "@radix-ui/react-label"
import Link from "next/link"
import { Calendar, Clock, Users, MapPin, Moon, Timer } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ExpandableDescription } from "@/components/sections/events/expandable-description"
import Navigation from "@/components/navigation"

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const eventData = await fetch(`${process.env.BASE_URL}/events/${id}`)
  const response = await eventData.json()
  const event: EventDetail = response.data

  return (
    <div className="w-screen min-h-screen flex flex-col items-center justify-start px-4 sm:px-8 md:px-12 lg:px-20 font-stack-sans-text">
      <div className="w-full mt-6 md:mt-10">
        <Navigation state="event" type="internal" name={event.event_title} />
      </div>
      <div className="w-full flex flex-col md:flex-row gap-6 lg:gap-10 items-start justify-start mt-6 md:mt-10">
        <Image src={event.logo_url} alt={event.event_title} width={500} height={300} className="w-full sm:w-96 md:w-80 h-auto aspect-square rounded-2xl mx-auto lg:mx-0" />
        <div className="w-full flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-start justify-between w-full gap-4">
            <div className="flex flex-col gap-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">{event.event_title}</h1>
              <div className="flex flex-wrap gap-2 sm:gap-4 uppercase">
                <Label className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-md border-2 whitespace-nowrap text-xs sm:text-sm">{event.cc_name}</Label>
                <Label className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-md border-2 whitespace-nowrap text-xs sm:text-sm">{event.type}</Label>
              </div>
            </div>
            <Link href="https://vtop.vit.ac.in/" target="_blank" rel="noopener noreferrer" className="cursor-pointer w-full sm:w-auto">
              <button className="uppercase rounded-lg font-semibold px-4 py-2 sm:px-6 sm:py-3 bg-primary-s shadow-lg shadow-primary-dark-s text-white flex items-center justify-center font-ibm-plex-mono text-xs sm:text-sm cursor-pointer w-full sm:w-auto">
                <span className="mr-2">Register</span>
                <Image src="/assets/left-arrow.png" alt="left arrow" width={20} height={20} className="w-2 h-fit" />
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-2 text-xs sm:text-sm tracking-wide uppercase font-ibm-plex-mono bg-slate-100 text-slate-700 border-2 rounded-lg border-slate-300">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-r border-b border-slate-300">
              <Calendar size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">
                {new Date(event.event_start_date).getFullYear() === 2030 ? (
                  "TBA"
                ) : (
                  <>
                    {new Date(event.event_start_date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}{" "}
                    -{" "}
                    {new Date(event.event_end_date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-b border-slate-300">
              <Clock size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">
                {new Date(event.event_start_date).getFullYear() === 2030 ? (
                  "TBA"
                ) : (
                  <>
                    {new Date(`${event.event_start_date}T${event.event_start_time}`).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}{" "}
                    -{" "}
                    {new Date(`${event.event_end_date}T${event.event_end_time}`).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-r border-b border-slate-300">
              <Timer size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">{event.duration ? `${event.duration} hrs` : "N/A"}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-b border-slate-300">
              <Users size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">{event.team_size || "N/A"}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3 border-r border-slate-300">
              <MapPin size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">{event.preferred_venue}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-2 sm:p-3">
              <Moon size={16} className="text-slate-700 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">{event.is_overnight ? "Overnight" : "No Overnight"}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full mt-6 md:mt-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">About the Event</h1>
        <ExpandableDescription text={event.description} />
        
        <Accordion type="single" collapsible className="w-full mt-4 md:mt-6">
          {event.competition_structure && (
            <AccordionItem value="structure">
              <AccordionTrigger className="text-lg sm:text-xl lg:text-2xl font-semibold">Competition Structure</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap font-light text-sm sm:text-base">{event.competition_structure}</p>
              </AccordionContent>
            </AccordionItem>
          )}
          
          {event.competition_rules && (
            <AccordionItem value="rules">
              <AccordionTrigger className="text-lg sm:text-xl lg:text-2xl font-semibold">Competition Rules</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap font-light text-sm sm:text-base">{event.competition_rules}</p>
              </AccordionContent>
            </AccordionItem>
          )}
          
          {event.judgement_criteria && (
            <AccordionItem value="criteria">
              <AccordionTrigger className="text-lg sm:text-xl lg:text-2xl font-semibold">Judgement Criteria</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap font-light text-sm sm:text-base">{event.judgement_criteria}</p>
              </AccordionContent>
            </AccordionItem>
          )}
          
          {event.faqs && (
            <AccordionItem value="faqs">
              <AccordionTrigger className="text-lg sm:text-xl lg:text-2xl font-semibold">FAQs</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap font-light text-sm sm:text-base">{event.faqs}</p>
              </AccordionContent>
            </AccordionItem>
          )}
          
          {event.workshop_outcome && (
            <AccordionItem value="outcome">
              <AccordionTrigger className="text-lg sm:text-xl lg:text-2xl font-semibold">Workshop Outcome</AccordionTrigger>
              <AccordionContent>
                <p className="whitespace-pre-wrap font-light text-sm sm:text-base">{event.workshop_outcome}</p>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </div>
    </div>
  )
}