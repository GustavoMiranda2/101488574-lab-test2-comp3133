//Name: Gustavo Miranda
//StudentID: 101488574

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MissionLaunch } from '../models/mission';
import { Spacexapi } from '../network/spacexapi';

interface MissionLinkCard {
  label: string;
  url: string;
}

@Component({
  selector: 'app-missionlist',
  standalone: false,
  templateUrl: './missionlist.html',
  styleUrl: './missionlist.css',
})
export class Missionlist implements OnInit {
  private readonly spacexService = inject(Spacexapi);
  private readonly missionSearchSignal = signal('');
  private readonly hiddenPatchUrls = signal(new Set<string>());

  protected readonly missionRoster = signal<MissionLaunch[]>([]);
  protected readonly busyState = signal(false);
  protected readonly pageIssue = signal('');
  protected readonly launchYearChoices = signal<string[]>([]);
  protected readonly selectedLaunchYear = signal('all');

  protected typedMissionSearch = '';

  protected readonly visibleMissionCards = computed(() => {
    const trimmedSearch = this.missionSearchSignal().trim().toLowerCase();

    if (!trimmedSearch) {
      return this.missionRoster();
    }

    return this.missionRoster().filter((missionCard) => {
      return (
        missionCard.mission_name.toLowerCase().includes(trimmedSearch) ||
        missionCard.rocket.rocket_name.toLowerCase().includes(trimmedSearch) ||
        missionCard.launch_year.toLowerCase().includes(trimmedSearch)
      );
    });
  });

  protected readonly duplicatedPatchUrls = computed(() => {
    const patchCountMap = new Map<string, number>();

    for (const missionCard of this.visibleMissionCards()) {
      const patchUrl = this.getListPatchUrl(missionCard);

      if (!patchUrl) {
        continue;
      }

      patchCountMap.set(patchUrl, (patchCountMap.get(patchUrl) ?? 0) + 1);
    }

    return new Set(
      [...patchCountMap.entries()]
        .filter(([, patchCount]) => patchCount > 1)
        .map(([patchUrl]) => patchUrl),
    );
  });

  ngOnInit(): void {
    this.loadMissionBatch('all');
  }

  protected updateMissionSearch(nextSearch: string): void {
    this.missionSearchSignal.set(nextSearch);
  }

  protected applyYearFilter(nextYear: string): void {
    this.selectedLaunchYear.set(nextYear);
    this.loadMissionBatch(nextYear);
  }

  protected getListPatchUrl(missionCard: MissionLaunch): string {
    return (
      missionCard.links.mission_patch_small ?? missionCard.links.mission_patch ?? ''
    );
  }

  protected shouldShowListPatch(missionCard: MissionLaunch): boolean {
    const patchUrl = this.getListPatchUrl(missionCard);

    return Boolean(
      patchUrl &&
        !this.hiddenPatchUrls().has(patchUrl) &&
        !this.duplicatedPatchUrls().has(patchUrl),
    );
  }

  protected hidePatchImage(patchUrl: string): void {
    if (!patchUrl) {
      return;
    }

    this.hiddenPatchUrls.update((currentHiddenPatches) => {
      const nextHiddenPatches = new Set(currentHiddenPatches);
      nextHiddenPatches.add(patchUrl);
      return nextHiddenPatches;
    });
  }

  protected buildLinkSet(missionCard: MissionLaunch): MissionLinkCard[] {
    const rawLinks = [
      { label: 'Article', url: missionCard.links.article_link },
      { label: 'Wikipedia', url: missionCard.links.wikipedia },
      { label: 'Video', url: missionCard.links.video_link },
    ];

    return rawLinks.filter(
      (infoLink): infoLink is MissionLinkCard => Boolean(infoLink.url),
    );
  }

  private loadMissionBatch(nextYear: string): void {
    this.busyState.set(true);
    this.pageIssue.set('');

    const missionRequest =
      nextYear === 'all'
        ? this.spacexService.getAllMissions()
        : this.spacexService.getMissionsByYear(nextYear);

    missionRequest.subscribe({
      next: (missionBatch) => {
        const orderedMissions = this.sortMissionBatch(missionBatch);

        this.missionRoster.set(orderedMissions);

        if (this.launchYearChoices().length === 0) {
          this.launchYearChoices.set(this.collectLaunchYears(orderedMissions));
        }

        this.busyState.set(false);
      },
      error: () => {
        this.pageIssue.set('Unable to load SpaceX missions right now.');
        this.missionRoster.set([]);
        this.busyState.set(false);
      },
    });
  }

  private sortMissionBatch(missionBatch: MissionLaunch[]): MissionLaunch[] {
    return [...missionBatch].sort((leftMission, rightMission) => {
      return (
        Number(leftMission.launch_year) - Number(rightMission.launch_year) ||
        leftMission.flight_number - rightMission.flight_number
      );
    });
  }

  private collectLaunchYears(missionBatch: MissionLaunch[]): string[] {
    return [...new Set(missionBatch.map((missionCard) => missionCard.launch_year))]
      .sort((leftYear, rightYear) => Number(rightYear) - Number(leftYear));
  }
}
