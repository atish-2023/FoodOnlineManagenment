import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private toastr: ToastrService) { }

  /**
   * Show success toast notification
   * @param message - The message to display
   * @param title - Optional title for the toast
   */
  success(message: string, title: string = 'Success'): void {
    this.toastr.success(message, title, {
      timeOut: 3000,
      progressBar: true,
      closeButton: true
    });
  }

  /**
   * Show error toast notification
   * @param message - The message to display
   * @param title - Optional title for the toast
   */
  error(message: string, title: string = 'Error'): void {
    this.toastr.error(message, title, {
      timeOut: 5000,
      progressBar: true,
      closeButton: true
    });
  }

  /**
   * Show info toast notification
   * @param message - The message to display
   * @param title - Optional title for the toast
   */
  info(message: string, title: string = 'Info'): void {
    this.toastr.info(message, title, {
      timeOut: 3000,
      progressBar: true,
      closeButton: true
    });
  }

  /**
   * Show warning toast notification
   * @param message - The message to display
   * @param title - Optional title for the toast
   */
  warning(message: string, title: string = 'Warning'): void {
    this.toastr.warning(message, title, {
      timeOut: 4000,
      progressBar: true,
      closeButton: true
    });
  }

  /**
   * Clear all toast notifications
   */
  clear(): void {
    this.toastr.clear();
  }
}