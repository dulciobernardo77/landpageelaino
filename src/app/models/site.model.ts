import { IconName } from './icon.model';

export interface ContactChannel {
  readonly icon: IconName;
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly note: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
}

export interface Testimonial {
  readonly name: string;
  readonly place: string;
  /** 1 to 5 stars. */
  readonly rating: number;
  /** Client message, rendered as an incoming WhatsApp-style bubble. */
  readonly quote: string;
  /** Short reply from ELAINO, rendered as an outgoing bubble. */
  readonly reply: string;
  /** Message time shown inside the bubble, e.g. "09:12". */
  readonly time: string;
}
