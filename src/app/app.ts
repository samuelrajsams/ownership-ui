import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // form model
  accountNumber = '';
  currentOwnerId = '';
  newOwnerId = '';

  // UI state
  loading = signal(false);
  message = signal('');
  error = signal(false);

  private apiUrl = 'https://r09oobihv0.execute-api.ap-south-1.amazonaws.com/dev/transfer-ownership';

  constructor(private http: HttpClient) {}

  submit() {
    this.message.set('');
    this.error.set(false);

    if (!this.accountNumber || !this.currentOwnerId || !this.newOwnerId) {
      this.message.set('All fields are required');
      this.error.set(true);
      return;
    }

    this.loading.set(true);

    const payload = {
      accountNumber: this.accountNumber,
      currentOwnerId: this.currentOwnerId,
      newOwnerId: this.newOwnerId,
    };

    this.http.post<any>(this.apiUrl, payload).subscribe({
      next: (res) => {
        this.message.set(res.message);
        this.loading.set(false);
      },
      error: (err) => {
        this.message.set(err.error?.message || 'Something went wrong');
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  protected onDigitsOnly(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '');
    this.accountNumber = input.value;
  }

  protected isFormValid(): boolean {
    return (
      this.accountNumber.trim().length > 0 &&
      this.currentOwnerId.trim().length > 0 &&
      this.newOwnerId.trim().length > 0 &&
      !this.loading()
    );
  }
}
