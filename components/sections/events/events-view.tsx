"use client"

import React, { useState, useEffect } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import {
  Filter as FilterIcon,
  Search,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import EventCard from "./event-card"
import EventsFilter from "./events-filter"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DrawerTitle,
  DrawerDescription,
  DrawerOverlay,
} from "@/components/ui/drawer"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { EventsResponse, Event, Pagination } from "@/app/types/eventList"
import { EventType } from "@/app/types/eventDetail"
import Navigation from "@/components/navigation"

export interface FilterState {
  search?: string
  type?: EventType[]
  start_date?: string
  end_date?: string
  start_time?: string
  end_time?: string
  duration?: number
  page: number
  limit: number
}

const EventsView = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [pagination, setPagination] = useState<Pagination | null>(null)

  const [searchTerm, setSearchTerm] = useState("")

  const [filtersState, setFiltersState] = useState<FilterState>(() => {
    const params = new URLSearchParams(searchParams.toString())

    const typeParam = params.get("type")
    const types = typeParam
      ? (typeParam.split(",").filter(Boolean) as FilterState["type"])
      : []

    return {
      search: params.get("search") || "",
      page: Number(params.get("page")) || 1,
      limit: Number(params.get("limit")) || 10,
      start_date: params.get("start_date") || undefined,
      end_date: params.get("end_date") || undefined,
      start_time: params.get("start_time") || undefined,
      end_time: params.get("end_time") || undefined,
      duration: params.get("duration") ? Number(params.get("duration")) : undefined,
      type: types,
    }
  })

  useEffect(() => {
    if (filtersState.search) {
      setSearchTerm(filtersState.search)
    }
  }, [filtersState.search])

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setFiltersState((prev) => {
        if (prev.search === searchTerm) return prev
        return { ...prev, search: searchTerm, page: 1 }
      })

      const params = new URLSearchParams(searchParams.toString())

      if (searchTerm) {
        params.set("search", searchTerm)
      } else {
        params.delete("search")
      }

      router.replace(`${pathname}?${params.toString()}`, { scroll: false })
    }, 500)

    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])

  useEffect(() => {
    const params = new URLSearchParams()

    if (filtersState.search) params.set("search", filtersState.search)
    if (filtersState.page && filtersState.page > 1)
      params.set("page", filtersState.page.toString())
    if (filtersState.limit !== 10)
      params.set("limit", filtersState.limit.toString())
    if (filtersState.start_date) params.set("start_date", filtersState.start_date)
    if (filtersState.end_date) params.set("end_date", filtersState.end_date)
    if (filtersState.start_time) params.set("start_time", filtersState.start_time)
    if (filtersState.end_time) params.set("end_time", filtersState.end_time)
    if (filtersState.duration) params.set("duration", filtersState.duration.toString())

    if (filtersState.type && filtersState.type.length > 0) {
      params.set("type", filtersState.type.join(","))
    }

    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }, [filtersState, pathname, router])

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true)
      try {
        const params = new URLSearchParams()

        Object.entries(filtersState).forEach(([key, value]) => {
          if (value === undefined || value === null || value === "") return
          if (Array.isArray(value)) {
            if (value.length > 0) params.append(key, value.join(","))
          } else {
            params.append(key, String(value))
          }
        })

        const res = await fetch(`/api/events?${params.toString()}`)

        if (res.ok) {
          const json: EventsResponse = await res.json()
          setEvents(json.data || [])
          setPagination(json.pagination || null)
        } else {
          console.error("Failed to fetch events:", res.statusText)
        }
      } catch (err) {
        console.error("Error fetching events:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [filtersState])

  const handlePrev = () => {
    setFiltersState((prev) => ({
      ...prev,
      page: Math.max(1, prev.page - 1),
    }))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNext = () => {
    setFiltersState((prev) => ({
      ...prev,
      page: prev.page + 1,
    }))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handlePageClick = (page: number) => {
    setFiltersState((prev) => ({
      ...prev,
      page,
    }))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const getPageNumbers = () => {
    const totalPages = pagination?.totalPages || 1
    const currentPage = filtersState.page
    const pages: (number | string)[] = []

    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      // Always show first page
      pages.push(1)

      if (currentPage > 3) {
        pages.push("...")
      }

      // Show pages around current page
      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (currentPage < totalPages - 2) {
        pages.push("...")
      }

      // Always show last page
      pages.push(totalPages)
    }

    return pages
  }

  return (
    <div className="font-nunito bg-background w-full bg-[url('/assets/events/patterns.svg')] p-4 pt-28 md:p-10 md:pt-30">
      <div className="mb-4 lg:hidden">
        <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
          <DrawerTrigger asChild>
            <Button
              size={"lg"}
              variant="outline"
              className="flex items-center gap-2 rounded-full border-2 border-black bg-white text-black hover:bg-gray-100"
            >
              <FilterIcon className="h-4 w-4" />
              <span>Show Filters</span>
            </Button>
          </DrawerTrigger>
          <DrawerOverlay className="fixed inset-0 z-50 bg-black/60" />
          <DrawerContent>
            <div className="mx-auto max-h-[85vh] w-full max-w-sm overflow-y-auto p-4 pb-8">
              <div className="hidden">
                <DrawerTitle>Event Filters</DrawerTitle>
                <DrawerDescription>
                  Adjust settings to find events
                </DrawerDescription>
              </div>
              <EventsFilter
                currentFilters={filtersState}
                setFilters={setFiltersState}
              />
              <Button
                className="mt-4 w-full bg-black text-white hover:bg-gray-800"
                onClick={() => setIsDrawerOpen(false)}
              >
                Show Results
              </Button>
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="grid min-h-screen w-full grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="hidden lg:col-span-1 lg:block">
          <div className="sticky top-[7rem] md:top-[7.5rem]">
            <div className="max-h-[calc(100vh-7rem)] md:max-h-[calc(100vh-7.5rem)] overflow-y-auto">
              <EventsFilter
          currentFilters={filtersState}
          setFilters={setFiltersState}
              />
            </div>
          </div>
        </aside>

        <main className="col-span-1 flex flex-col justify-between lg:col-span-3">
          <div>
            <div className="font-nunito mb-6 text-lg">
              <Navigation state="events" />
            </div>
            <div className="mb-6 flex gap-4 sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                  ) : (
                    <Search className="h-4 w-4 text-gray-500" />
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Search events..."
                  className="block w-full rounded-full border-2 border-black bg-white py-2 pr-3 pl-10 text-sm placeholder-gray-500 transition-all focus:border-black focus:ring-0 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden text-sm font-bold whitespace-nowrap text-gray-700 sm:block">
                  Show:
                </span>
                <Select
                  value={filtersState.limit.toString()}
                  onValueChange={(val) =>
                    setFiltersState((prev) => ({
                      ...prev,
                      limit: Number(val),
                      page: 1,
                    }))
                  }
                >
                  <SelectTrigger className="w-20 rounded-full border-2 border-black bg-white focus:ring-0">
                    <SelectValue placeholder="10" />
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    align="end"
                    className="rounded-sm border-2 border-black"
                  >
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {loading && events.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-xl font-bold text-gray-900">
                  Loading Events...
                </p>
                <p className="text-gray-500">
                  Please wait while we fetch the latest events for you.
                </p>
              </div>
            )}

            {events.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-6 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-1 ${loading ? "pointer-events-none opacity-50" : "opacity-100"}`}
              >
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}

            {!loading && events.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-xl font-bold text-gray-900">
                  No events found.
                </p>
                <p className="text-gray-500">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            )}
          </div>

          {events.length > 0 && (
            <div className="mt-10 border-t-2 border-black pt-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrev}
                    disabled={filtersState.page === 1 || loading}
                    className="hover:bg-chart-6 flex items-center justify-center gap-2 rounded-full border-2 border-black px-6 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  <div className="flex flex-col items-center gap-1 text-center">
                    <span className="text-sm font-bold">
                      Showing {(filtersState.page - 1) * filtersState.limit + 1}-
                      {Math.min(
                        filtersState.page * filtersState.limit,
                        pagination?.total || 0
                      )}{" "}
                      of {pagination?.total || 0} events
                    </span>
                    <span className="text-xs text-gray-600">
                      Page {filtersState.page} of {pagination?.totalPages || 1}
                    </span>
                  </div>

                  <Button
                    variant="outline"
                    onClick={handleNext}
                    disabled={
                      (pagination && filtersState.page >= pagination.totalPages) ||
                      loading ||
                      events.length === 0
                    }
                    className="hover:bg-chart-6 flex items-center justify-center gap-2 rounded-full border-2 border-black px-6 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                {/* Page Number Buttons */}
                {pagination && pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center gap-1 flex-wrap">
                    {getPageNumbers().map((page, index) => {
                      if (page === "...") {
                        return (
                          <span
                            key={`ellipsis-${index}`}
                            className="px-2 py-1 text-sm text-gray-500"
                          >
                            ...
                          </span>
                        )
                      }

                      const pageNum = page as number
                      const isActive = pageNum === filtersState.page

                      return (
                        <Button
                          key={pageNum}
                          variant="outline"
                          onClick={() => handlePageClick(pageNum)}
                          disabled={loading}
                          className={`min-w-10 h-10 rounded-lg border-2 border-black px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                            isActive
                              ? "bg-black text-white hover:bg-gray-800"
                              : "bg-white text-black hover:bg-gray-100"
                          }`}
                        >
                          {pageNum}
                        </Button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default EventsView
