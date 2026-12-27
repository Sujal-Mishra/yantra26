import React from "react"
import { Metadata } from "next"
import { Suspense } from "react"
import EventsView from "@/components/sections/events/events-view"

export const metadata: Metadata = {
  title: "Yantra Events | VIT Vellore",
  description:
    "The largest student-run tech community in VIT Vellore, hosting workshops, hackathons, and tech talks to empower students with cutting-edge skills and knowledge.",
}

const EventsPage = () => {
  return (
    <Suspense fallback={null}>
      <EventsView />
    </Suspense>
  )
}

export default EventsPage
