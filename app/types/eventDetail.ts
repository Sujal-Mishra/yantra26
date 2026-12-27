export interface SlotDetail {
  start_date: string
  end_date: string
  venue: string
}

export interface EventDetail {
  id: string
  cc_name: string
  type: string
  event_title: string
  expected_capacity: number
  duration: number
  event_start_date: string
  event_start_time: string
  event_end_date: string
  event_end_time: string
  expected_sponsorship: number
  expected_prize_money: number
  is_overnight: boolean
  poc_name: string
  poc_registration_number: string
  poc_contact: string
  collaborating_cc: string
  preferred_venue: string
  description: string
  competition_structure: string
  competition_rules: string
  judgement_criteria: string
  faqs: string
  team_size: string
  workshop_outcome: string | null
  workshop_type: string | null
  speaker_name: string | null
  eligibility_first_year: boolean
  eligibility_second_year: boolean
  eligibility_third_year: boolean
  eligibility_fourth_year: boolean
  submitted_by: string
  logo_url: string
  status: string
  created_at: string
  updated_at: string
}

export const eventTypes = [
  "workshop",
  "hackathon",
  "tech_talk",
  "tech_competition",
] as const

export type EventType = (typeof eventTypes)[number]
