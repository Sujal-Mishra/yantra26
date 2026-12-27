"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronDown, Filter, Calendar as CalendarIcon, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns"
import { FilterState } from "./events-view"
import type { EventType } from "@/app/types/eventDetail"
import { eventTypes } from "@/app/types/eventDetail"

interface EventsFilterProps {
  currentFilters: FilterState
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>
}

const DatePicker = ({
  label,
  dateStr,
  onCommit,
}: {
  label: string
  dateStr?: string
  onCommit: (formattedDate: string | undefined) => void
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  
  const date = dateStr ? new Date(dateStr) : undefined
  const isValidDate = date && !isNaN(date.getTime())

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setIsPopoverOpen(false)
    if (!selectedDate) {
      onCommit(undefined)
      return
    }
    const formatted = format(selectedDate, "yyyy-MM-dd")
    onCommit(formatted)
  }

  return (
    <div className="flex flex-col gap-2">
      <Label className="text-xs font-bold tracking-wider text-gray-500 uppercase">
        {label}
      </Label>
      <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-full justify-start rounded-none border-2 border-slate-300 text-left font-normal hover:bg-gray-100",
              !isValidDate && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {isValidDate ? format(date, "P") : <span>Select Date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto rounded-none border-2 border-slate-300 p-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          align="start"
        >
          <Calendar
            mode="single"
            selected={isValidDate ? date : undefined}
            onSelect={handleDateSelect}
            initialFocus
            className="bg-white"
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

const FilterSection = ({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}) => {
  return (
    <div className="border-b-2 border-slate-300 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between bg-white px-4 py-4 transition-colors hover:bg-gray-50"
      >
        <span className="font-bold tracking-wide text-slate-500 uppercase">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-slate-500 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden bg-white transition-all duration-300 ease-in-out",
          isOpen ? "opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="p-4 pt-0">{children}</div>
      </div>
    </div>
  )
}

const EventsFilter = ({ currentFilters, setFilters }: EventsFilterProps) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    eventType: false,
    dateRange: false,
    timeRange: false,
    duration: false,
  })

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const handleTypeChange = (type: EventType) => {
    setFilters((prev) => {
      const currentTypes = prev.type || []
      const isSelected = currentTypes.includes(type as EventType)

      let newTypes
      if (isSelected) {
        newTypes = currentTypes.filter((t) => t !== type)
      } else {
        newTypes = [...currentTypes, type as EventType]
      }
      return { ...prev, type: newTypes, page: 1 }
    })
  }

  const handleStartDateCommit = (formattedDate: string | undefined) => {
    setFilters((prev) => ({
      ...prev,
      start_date: formattedDate,
      page: 1,
    }))
  }

  const handleEndDateCommit = (formattedDate: string | undefined) => {
    setFilters((prev) => ({
      ...prev,
      end_date: formattedDate,
      page: 1,
    }))
  }

  const handleStartTimeChange = (time: string) => {
    setFilters((prev) => ({
      ...prev,
      start_time: time || undefined,
      page: 1,
    }))
  }

  const handleEndTimeChange = (time: string) => {
    setFilters((prev) => ({
      ...prev,
      end_time: time || undefined,
      page: 1,
    }))
  }

  const handleDurationChange = (duration: string) => {
    const num = parseInt(duration)
    setFilters((prev) => ({
      ...prev,
      duration: isNaN(num) ? undefined : num,
      page: 1,
    }))
  }

  const clearAll = () => {
    setFilters({
      page: 1,
      limit: 10,
      type: [],
      start_date: undefined,
      end_date: undefined,
      start_time: undefined,
      end_time: undefined,
      duration: undefined,
    })
    setOpenSections({
      eventType: false,
      dateRange: false,
      timeRange: false,
      duration: false,
    })
  }

  return (
    <div className="font-ibm-plex-mono w-full max-w-sm">
      <div className="border-2 border-slate-300 rounded-lg bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center justify-between border-b-2 border-slate-300 p-4">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <span className="text-lg font-bold tracking-wider">FILTERS</span>
          </div>
          <button
            onClick={clearAll}
            className="text-sm font-medium text-black decoration-purple-900 underline-offset-4 hover:underline"
          >
            Clear All
          </button>
        </div>

        <div className="flex flex-col">
          <FilterSection
            title="Type"
            isOpen={openSections.eventType}
            onToggle={() => toggleSection("eventType")}
          >
            <div className="space-y-3 pt-2">
              {eventTypes.map((type) => (
                <label
                  key={type}
                  className="group flex cursor-pointer items-center gap-3"
                >
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      className="peer h-5 w-5 appearance-none border-2 border-gray-400 transition-all checked:border-slate-300 checked:bg-black"
                      checked={
                        currentFilters.type?.includes(type as EventType) ||
                        false
                      }
                      onChange={() => handleTypeChange(type)}
                    />
                    <svg
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M2 6L5 9L10 3"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700 capitalize group-hover:text-slate-500">
                    {type.replace(/_/g, " ")}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            title="Date Range"
            isOpen={openSections.dateRange}
            onToggle={() => toggleSection("dateRange")}
          >
            <div className="space-y-4 pt-2 pb-2">
              <DatePicker
                label="Start Date"
                dateStr={currentFilters.start_date}
                onCommit={handleStartDateCommit}
              />
              <DatePicker
                label="End Date"
                dateStr={currentFilters.end_date}
                onCommit={handleEndDateCommit}
              />
            </div>
          </FilterSection>

          <FilterSection
            title="Time Range"
            isOpen={openSections.timeRange}
            onToggle={() => toggleSection("timeRange")}
          >
            <div className="space-y-4 pt-2 pb-2">
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-bold tracking-wider text-gray-500 uppercase">
                  Start Time
                </Label>
                <div className="relative">
                  <Clock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    type="time"
                    value={currentFilters.start_time || ""}
                    onChange={(e) => handleStartTimeChange(e.target.value)}
                    className="w-full rounded-none border-2 border-slate-300 pl-10 focus:ring-0"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-xs font-bold tracking-wider text-gray-500 uppercase">
                  End Time
                </Label>
                <div className="relative">
                  <Clock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    type="time"
                    value={currentFilters.end_time || ""}
                    onChange={(e) => handleEndTimeChange(e.target.value)}
                    className="w-full rounded-none border-2 border-slate-300 pl-10 focus:ring-0"
                  />
                </div>
              </div>
            </div>
          </FilterSection>

          <FilterSection
            title="Duration"
            isOpen={openSections.duration}
            onToggle={() => toggleSection("duration")}
          >
            <div className="space-y-2 pt-2 pb-2">
              <Label className="text-xs font-bold tracking-wider text-gray-500 uppercase">
                Duration (in hours)
              </Label>
              <Input
                type="number"
                min="0"
                step="2"
                placeholder="e.g., 24"
                value={currentFilters.duration || ""}
                onChange={(e) => handleDurationChange(e.target.value)}
                className="w-full rounded-none border-2 border-slate-300 focus:ring-0"
              />
            </div>
          </FilterSection>
        </div>
      </div>
    </div>
  )
}

export default EventsFilter
