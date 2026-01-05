import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-snackbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './snackbar.component.html',
  styleUrls: ['./snackbar.component.css']
})
export class SnackbarComponent implements OnDestroy {
  message: string | null = null;
  private sub?: Subscription;

  constructor(private snackbar: SnackbarService) {
    this.sub = this.snackbar.messages.subscribe(m => this.message = m);
  }

  dismiss() {
    this.snackbar.clear();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
