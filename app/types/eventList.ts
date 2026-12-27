export interface Event {
  id: string
  logo_link: string | null
  event_name: string
  cc_name: string
  event_type: string
  start_date: string
  end_date: string
  start_time: string
  end_time: string
  description: string
  duration: number
  venue: string
  team_size: string | null
}

export interface Pagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface EventsResponse {
  success: boolean
  pagination: Pagination
  data: Event[]
}
