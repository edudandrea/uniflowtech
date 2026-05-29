import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly contactConfig = {
    email: 'contato@uniflowtech.com.br',
    whatsappNumber: '51985415475',
    site: 'uniflowtech.com.br',
  };

  protected contactForm = {
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: 'Desenvolvimento de sistemas',
    message: '',
  };

  protected sendEmail(): void {
    window.location.href = this.buildMailtoLink();
  }

  protected sendWhatsapp(): void {
    window.open(this.buildWhatsappLink(), '_blank', 'noopener');
  }

  private buildMailtoLink(): string {
    const subject = encodeURIComponent(`Contato pelo site - ${this.contactForm.name}`);
    const body = encodeURIComponent(this.buildMessageBody());

    return `mailto:${this.contactConfig.email}?subject=${subject}&body=${body}`;
  }

  private buildWhatsappLink(): string {
    const message = encodeURIComponent(this.buildMessageBody());

    return `https://wa.me/${this.contactConfig.whatsappNumber}?text=${message}`;
  }

  private buildMessageBody(): string {
    return [
      'Ola, Uniflowtech!',
      '',
      'Gostaria de conversar sobre um projeto.',
      '',
      `Nome: ${this.contactForm.name}`,
      `Empresa: ${this.contactForm.company || 'Nao informado'}`,
      `E-mail: ${this.contactForm.email}`,
      `Telefone: ${this.contactForm.phone || 'Nao informado'}`,
      `Interesse: ${this.contactForm.interest}`,
      '',
      'Mensagem:',
      this.contactForm.message,
    ].join('\n');
  }
}
