import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FestiveService } from '../../../core/festive.service';

interface AnnouncementMessage {
  readonly label: string;
  readonly separator: string;
}

@Component({
  selector: 'app-announcement-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './announcement-bar.component.html',
  styleUrl: './announcement-bar.component.css',
})
export class AnnouncementBarComponent {
  protected readonly festive = inject(FestiveService);

  private readonly baseMessages: readonly AnnouncementMessage[] = [
    { label: 'Pagamento só na entrega', separator: '✦' },
    { label: 'Entrega grátis em Luanda', separator: '%' },
    { label: 'Desconto a partir de 2 unidades', separator: '✦' },
    { label: 'Suporte 24/7', separator: '✦' },
  ];

  protected readonly messages: readonly AnnouncementMessage[] = this.festive.isFestive
    ? [{ label: 'Boas festas da ELAINO', separator: '❄' }, ...this.baseMessages]
    : this.baseMessages;

  /**
   * The messages are rendered 8 times and the track translates by -50%, so the
   * loop is seamless even on ultra-wide monitors (no empty gaps).
   */
  protected readonly groups: readonly number[] = Array.from({ length: 8 }, (_, index) => index);
}
