import { Injectable } from '@angular/core';
import { ContactChannel, SocialLink, Testimonial } from '../models/site.model';

/**
 * Single source of truth for brand copy and contact details.
 * Phone, email, WhatsApp and social profiles are the official ones.
 */
@Injectable({ providedIn: 'root' })
export class SiteService {
  readonly name = 'ELAINO';

  readonly tagline = 'Produtos simples. Dias mais leves.';

  readonly phone = '+244 952 326 824';
  readonly phoneHref = 'tel:+244952326824';
  readonly email = 'elainocomercial@gmail.com';
  readonly location = 'Kilamba';
  readonly locationHref = 'https://maps.google.com/?q=Kilamba%20Luanda%20Angola';
  readonly whatsappNumber = '244952326824';

  readonly contactChannels: readonly ContactChannel[] = [
    {
      icon: 'phone',
      label: 'Telefone / WhatsApp',
      value: this.phone,
      href: this.phoneHref,
      note: 'Atendimento de segunda a domingo.',
    },
    {
      icon: 'mail',
      label: 'Email',
      value: this.email,
      href: `mailto:${this.email}`,
      note: 'Respondemos com brevidade.',
    },
    {
      icon: 'pin',
      label: 'Localização',
      value: this.location,
      href: this.locationHref,
      note: 'Entregas grátis em toda a província de Luanda.',
    },
  ];

  readonly socials: readonly SocialLink[] = [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/elaino_comercial/',
      icon: 'instagram',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61596689546420',
      icon: 'facebook',
    },
    { label: 'WhatsApp', href: this.whatsappLink(), icon: 'whatsapp' },
  ];

  /**
   * Depoimentos escritos como rascunho para o site — confirmar com os clientes
   * reais (nome, localidade e texto) antes de publicar.
   */
  readonly testimonials: readonly Testimonial[] = [
    {
      name: 'Joana Miguel',
      place: 'Kilamba',
      rating: 5,
      quote:
        'Encomendei a Fregona Giratória na sexta-feira e recebi no sábado de manhã. Paguei só na entrega, fiquei muito mais tranquila.',
      reply: 'Obrigado pela preferência, Joana! Estamos por aqui para o que precisar.',
      time: '09:12',
    },
    {
      name: 'Carlos Domingos',
      place: 'Talatona',
      rating: 5,
      quote:
        'Falei com a ELAINO pelo WhatsApp e responderam logo. A máquina de algodão doce foi a sensação da festa do meu filho.',
      reply: 'Ficamos contentes, Carlos. Obrigado pelo contacto!',
      time: '13:48',
    },
    {
      name: 'Esperança Kiala',
      place: 'Luanda',
      rating: 5,
      quote:
        'Comprei duas unidades para oferecer: chegaram bem embaladas e o desconto por quantidade compensou mesmo.',
      reply: 'Obrigado pela confiança, Esperança! Conte connosco sempre que precisar.',
      time: '18:05',
    },
  ];

  whatsappLink(message = 'Olá ELAINO! Gostaria de mais informações sobre os vossos produtos.'): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
}
