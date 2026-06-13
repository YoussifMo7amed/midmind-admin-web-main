import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError, tap, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DoctorApproval {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  specialty: string;
  licenseNumber: string;
  qualifications: string;
  consultationFee: number;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/api/Admin/Doctors`;

  pendingDoctors = signal<DoctorApproval[]>([]);
  isLoading = signal(false);
  errorMsg = signal<string | null>(null);

  getPendingDoctors(): Observable<any> {
    this.isLoading.set(true);
    this.errorMsg.set(null);
    return this.http.get<any>(`${this.baseUrl}/pending`).pipe(
      map((res: any) => res.data),
      tap(data => {
        this.pendingDoctors.set(data || []);
        this.isLoading.set(false);
      }),
      catchError(err => {
        console.error('Error fetching pending doctors:', err);
        this.errorMsg.set(err.error?.message || 'Failed to load pending doctors.');
        this.isLoading.set(false);
        return throwError(() => err);
      })
    );
  }

  approveDoctor(id: string): Observable<any> {
    return this.http.patch<any>(`${this.baseUrl}/${id}/approve`, {}).pipe(
      tap(() => {
        // Remove from list after approval
        this.pendingDoctors.update(docs => docs.filter(d => d.id !== id));
      })
    );
  }

  rejectDoctor(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        // Remove from list after rejection
        this.pendingDoctors.update(docs => docs.filter(d => d.id !== id));
      })
    );
  }
}