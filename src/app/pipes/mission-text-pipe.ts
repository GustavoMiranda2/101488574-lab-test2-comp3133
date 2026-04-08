//Name: Gustavo Miranda
//StudentID: 101488574

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'missionText',
  standalone: false,
})
export class MissionTextPipe implements PipeTransform {
  transform(
    value: string | null | undefined,
    characterLimit: number = 160,
  ): string {
    const cleanText = value?.trim();

    if (!cleanText) {
      return 'No mission summary available.';
    }

    if (cleanText.length <= characterLimit) {
      return cleanText;
    }

    return `${cleanText.slice(0, characterLimit).trimEnd()}...`;
  }
}
