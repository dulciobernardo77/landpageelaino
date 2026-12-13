import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FestiveService } from './core/festive.service';
import { AnnouncementBarComponent } from './shared/components/announcement-bar/announcement-bar.component';
import { FestiveSparklesComponent } from './shared/components/festive-sparkles/festive-sparkles.component';
import { FooterComponent } from './shared/components/footer/footer.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AnnouncementBarComponent,
    FooterComponent,
    FestiveSparklesComponent,
    RouterOutlet,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly festive = inject(FestiveService);
}
