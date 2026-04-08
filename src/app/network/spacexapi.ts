//Name: Gustavo Miranda
//StudentID: 101488574

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MissionLaunch } from '../models/mission';

@Injectable({
  providedIn: 'root',
})
export class Spacexapi {
  private readonly missionApiRoot = 'https://api.spacexdata.com/v3/launches';

  constructor(private readonly http: HttpClient) {}

  getAllMissions(): Observable<MissionLaunch[]> {
    return this.http.get<MissionLaunch[]>(this.missionApiRoot);
  }

  getMissionsByYear(launchYear: string): Observable<MissionLaunch[]> {
    const safeYear = encodeURIComponent(launchYear);
    return this.http.get<MissionLaunch[]>(
      `${this.missionApiRoot}?launch_year=${safeYear}`,
    );
  }

  getMissionDetails(flightNumber: number): Observable<MissionLaunch> {
    return this.http.get<MissionLaunch>(
      `${this.missionApiRoot}/${flightNumber}`,
    );
  }
}
