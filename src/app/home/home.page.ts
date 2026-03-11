import { Component, OnInit, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonAvatar, IonLabel,
  IonSearchbar, IonSkeletonText, IonBadge,
  IonInfiniteScroll, IonInfiniteScrollContent
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { DatePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../services/movie.service';
import { Movie } from '../services/interfaces';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonAvatar, IonLabel,
    IonSearchbar, IonSkeletonText, IonBadge,
    IonInfiniteScroll, IonInfiniteScrollContent,
    RouterLink, 
    DatePipe,
    SlicePipe,
    FormsModule
  ]
})
export class HomePage implements OnInit {
  private movieService = inject(MovieService);
  
  movies: Movie[] = [];
  currentPage = 1;
  totalPages = 1;
  isLoading = true;
  searchQuery = '';
  imageBaseUrl = 'https://image.tmdb.org/t/p/w200';

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies(event?: any) {
    this.movieService.getPopularMovies(this.currentPage).subscribe({
      next: (response) => {
        this.movies = [...this.movies, ...response.results];
        this.totalPages = response.total_pages;
        this.isLoading = false;
        
        if (event) {
          event.target.complete();
        }
      },
      error: (error) => {
        console.error('Error loading movies:', error);
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  loadMore(event: any) {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadMovies(event);
    } else {
      event.target.complete();
    }
  }

  searchMovies() {
    this.currentPage = 1;
    if (this.searchQuery.trim()) {
      this.movieService.searchMovies(this.searchQuery).subscribe({
        next: (response) => {
          this.movies = response.results;
        }
      });
    } else {
      this.movies = [];
      this.loadMovies();
    }
  }

  trackById(index: number, movie: Movie) {
    return movie.id;
  }
}