import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonBadge, IonIcon, IonButtons } from '@ionic/angular/standalone';
import { DatePipe } from '@angular/common';
import { MovieService } from '../services/movie.service';
import { MovieDetails } from '../services/interfaces';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonButtons, 
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonBadge, IonIcon,
    DatePipe
  ]
})
export class DetailsPage implements OnInit {
  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
  
  movie: MovieDetails | null = null;
  isLoading = true;
  imageBaseUrl = 'https://image.tmdb.org/t/p/w500';

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMovieDetails(+id);
    }
  }

  loadMovieDetails(id: number) {
    this.movieService.getMovieDetails(id).subscribe({
      next: (data) => {
        this.movie = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading movie details:', error);
        this.isLoading = false;
      }
    });
  }

  goBack() {
    window.history.back();
  }
}