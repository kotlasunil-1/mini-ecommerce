import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { LoadingService } from '../../core/services/loading.service';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.css']
})
export class LoadingSpinnerComponent implements OnDestroy {
  visible = false;
  private sub?: Subscription;

  constructor(private loading: LoadingService) {
    this.sub = this.loading.isLoading.subscribe(v => this.visible = v);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
