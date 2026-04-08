//Name: Gustavo Miranda
//StudentID: 101488574

import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MissionLaunch } from '../models/mission';
import { Spacexapi } from '../network/spacexapi';

interface MissionLinkCard {
  label: string;
  url: string;
}

@Component({
  selector: 'app-missiondetails',
  standalone: false,
  templateUrl: './missiondetails.html',
  styleUrl: './missiondetails.css',
})
export class Missiondetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly spacexService = inject(Spacexapi);
  private readonly detailPatchHidden = signal(false);

  protected readonly missionSpotlight = signal<MissionLaunch | null>(null);
  protected readonly busyState = signal(false);
  protected readonly pageIssue = signal('');

  protected readonly resourceLinks = computed(() => {
    const missionCard = this.missionSpotlight();

    if (!missionCard) {
      return [];
    }

    const rawLinks = [
      { label: 'Article', url: missionCard.links.article_link },
      { label: 'Wikipedia', url: missionCard.links.wikipedia },
      { label: 'Watch Video', url: missionCard.links.video_link },
    ];

    return rawLinks.filter(
      (infoLink): infoLink is MissionLinkCard => Boolean(infoLink.url),
    );
  });

  protected readonly detailPatchUrl = computed(() => {
    const missionCard = this.missionSpotlight();

    if (!missionCard) {
      return '';
    }

    return missionCard.links.mission_patch ?? missionCard.links.mission_patch_small ?? '';
  });

  protected readonly shouldShowDetailPatch = computed(() => {
    return Boolean(this.detailPatchUrl() && !this.detailPatchHidden());
  });

  ngOnInit(): void {
    const flightNumber = Number(this.route.snapshot.paramMap.get('flightNumber'));

    if (!flightNumber) {
      this.pageIssue.set('Mission not found.');
      return;
    }

    this.loadMissionCard(flightNumber);
  }

  private loadMissionCard(flightNumber: number): void {
    this.busyState.set(true);
    this.pageIssue.set('');
    this.detailPatchHidden.set(false);

    this.spacexService.getMissionDetails(flightNumber).subscribe({
      next: (missionCard) => {
        this.missionSpotlight.set(missionCard);
        this.busyState.set(false);
      },
      error: () => {
        this.pageIssue.set('Unable to load mission details right now.');
        this.missionSpotlight.set(null);
        this.busyState.set(false);
      },
    });
  }

  protected hideDetailPatch(): void {
    this.detailPatchHidden.set(true);
  }
}
