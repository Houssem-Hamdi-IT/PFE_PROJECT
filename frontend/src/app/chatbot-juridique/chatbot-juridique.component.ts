import { Component, OnInit } from '@angular/core';
import { ChatbotJuridiqueService } from '../core/services/chatbot-juridique.service';

@Component({
  selector: 'app-chatbot-juridique',
  templateUrl: './chatbot-juridique.component.html',
  styleUrls: ['./chatbot-juridique.component.css']
})
export class ChatbotJuridiqueComponent implements OnInit {

  question: string = '';
  loading: boolean = false;
  erreur: string = '';

  messages: {
    text: string,
    type: 'user' | 'bot' | 'error',
    time?: Date
  }[] = [];

  // IMPORTANT
  isMinimized: boolean = false;
  isClosed: boolean = false;

  constructor(
    private chatbotService: ChatbotJuridiqueService
  ) {}

  ngOnInit(): void {

    this.isClosed = false;

    this.messages.push({
      text: 'Bienvenue, en quoi pouvons-nous vous aider ?',
      type: 'bot',
      time: new Date()
    });
  }

  poserQuestion(): void {

    if (!this.question || !this.question.trim()) {
      return;
    }

    const currentQuestion = this.question;

    // MESSAGE USER
    this.messages.push({
      text: currentQuestion,
      type: 'user',
      time: new Date()
    });

    this.question = '';
    this.loading = true;

    this.chatbotService.getAnswer(currentQuestion).subscribe({

      next: (data: any) => {

        this.loading = false;

        const reponse =
          data?.réponse ||
          data?.response ||
          'Aucune réponse trouvée';

        this.animateText(reponse);
      },

      error: (err) => {

        console.error(err);

        this.loading = false;

        this.messages.push({
          text: 'Erreur lors de la récupération de la réponse.',
          type: 'error',
          time: new Date()
        });
      }
    });
  }

  animateText(fullText: string): void {

    const words = fullText.split(' ');

    let index = 0;

    this.messages.push({
      text: '',
      type: 'bot',
      time: new Date()
    });

    const messageIndex = this.messages.length - 1;

    const interval = setInterval(() => {

      if (index < words.length) {

        this.messages[messageIndex].text +=
          (index === 0 ? '' : ' ') + words[index];

        index++;

      } else {

        clearInterval(interval);
      }

    }, 40);
  }

  minimiserChat(): void {

    this.isMinimized = !this.isMinimized;
  }

  fermerChat(): void {

    this.isClosed = true;
  }
}