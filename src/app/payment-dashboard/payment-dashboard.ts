import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PaymentService } from '../core/services/payment.service';

@Component({
  selector: 'app-payment-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './payment-dashboard.html',
  styleUrl: './payment-dashboard.css',
})
export class PaymentDashboard implements OnInit {
  public paymentService = inject(PaymentService);
  
  // For Modal
  isModalOpen = signal(false);
  
  currentPage = signal(1);
  pageSize = signal(10);
  
  paginatedPayments = computed(() => {
    const all = this.paymentService.paymentsData();
    if (!all) return [];
    const startIndex = (this.currentPage() - 1) * this.pageSize();
    return all.slice(startIndex, startIndex + this.pageSize());
  });

  totalPages = computed(() => {
    const all = this.paymentService.paymentsData();
    if (!all) return 1;
    return Math.ceil(all.length / this.pageSize()) || 1;
  });

  pagesArray = computed(() => {
    const pages = [];
    for (let i = 1; i <= this.totalPages(); i++) {
      pages.push(i);
    }
    return pages;
  });

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }


  ngOnInit() {
    this.paymentService.fetchPaymentsSummary();
    this.paymentService.fetchPayments();
  }

  viewDetails(id: string) {
    this.paymentService.fetchPaymentById(id);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.paymentService.clearSelectedPayment();
  }
}

