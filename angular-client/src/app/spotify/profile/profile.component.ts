import { Component, computed, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { SpotifyService } from '../spotify.service';
import { UserProfile } from '@spotify/web-api-ts-sdk';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  private spotifyService = inject(SpotifyService);
  userProfile = computed<UserProfile | undefined>(() =>
    this.spotifyService.ro_userProfile()
  );
}
