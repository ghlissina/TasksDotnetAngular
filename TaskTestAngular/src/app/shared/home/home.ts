import { animate, style, transition, trigger } from '@angular/animations';
import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule, NgFor],
  templateUrl: './home.html',
  styleUrl: './home.css',
 animations: [
    trigger('carouselAnimation', [
      transition('void => *', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 }))
      ]),
      transition('* => void', [
        animate('300ms', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class Home {
  // Données pour le carrousel
  carouselItems = [
    {
      title: 'Tasks',
      description: 'Organisez votre travail et boostez votre productivité',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
      buttonText: 'Commencer',
      buttonLink: '/tasks'
    },
    {
      title: 'Collaboration',
      description: 'Travaillez ensemble sur des projets communs',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
      buttonText: 'En savoir plus',
      buttonLink: '/team'
    },
    {
      title: 'Analyses',
      description: 'Suivez votre progression avec des statistiques avancées',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
      buttonText: 'Voir les stats',
      buttonLink: '/stats'
    }
  ];

  currentSlide = 0;

  // Méthode pour changer de slide
  onNextClick() {
    const next = this.currentSlide + 1;
    this.currentSlide = next === this.carouselItems.length ? 0 : next;
  }

  onPrevClick() {
    const previous = this.currentSlide - 1;
    this.currentSlide = previous < 0 ? this.carouselItems.length - 1 : previous;
  }

  // Méthode pour aller à un slide spécifique
  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
