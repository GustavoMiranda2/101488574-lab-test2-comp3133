//Name: Gustavo Miranda
//StudentID: 101488574

export interface MissionLinks {
  mission_patch: string | null;
  mission_patch_small: string | null;
  article_link: string | null;
  wikipedia: string | null;
  video_link: string | null;
}

export interface MissionRocket {
  rocket_name: string;
  rocket_type: string;
}

export interface MissionLaunchSite {
  site_name: string;
  site_name_long: string;
}

export interface MissionFailureDetails {
  reason: string;
  time: number | null;
  altitude: number | null;
}

export interface MissionLaunch {
  flight_number: number;
  mission_name: string;
  launch_year: string;
  launch_date_utc: string;
  details: string | null;
  upcoming: boolean;
  launch_success: boolean | null;
  rocket: MissionRocket;
  launch_site: MissionLaunchSite;
  launch_failure_details?: MissionFailureDetails | null;
  links: MissionLinks;
}
