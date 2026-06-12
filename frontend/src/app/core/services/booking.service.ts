import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  ApiResponse, Booking, CreateBookingRequest, AssignBookingRequest,
  UpdateStatusRequest, DashboardMetrics, PagedResponse
} from '../models/booking.model';
import { API_BASE_URL } from '../constants/api.constants';
import { BookingStatus } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {

  constructor(private http: HttpClient) {}

  createBooking(request: CreateBookingRequest): Observable<Booking> {
    return this.http.post<ApiResponse<Booking>>(`${API_BASE_URL}/bookings`, request)
      .pipe(map(r => r.data));
  }

  getBookings(params: {
    search?: string;
    status?: BookingStatus | null;
    page?: number;
    size?: number;
    sortBy?: string;
    sortDir?: string;
  }): Observable<ApiResponse<PagedResponse<Booking>>> {
    let httpParams = new HttpParams()
      .set('page', params.page ?? 0)
      .set('size', params.size ?? 20)
      .set('sortBy', params.sortBy ?? 'createdAt')
      .set('sortDir', params.sortDir ?? 'desc');

    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.status) httpParams = httpParams.set('status', params.status);

    return this.http.get<ApiResponse<PagedResponse<Booking>>>(`${API_BASE_URL}/bookings`, { params: httpParams });
  }

  getBookingById(id: number): Observable<Booking> {
    return this.http.get<ApiResponse<Booking>>(`${API_BASE_URL}/bookings/${id}`)
      .pipe(map(r => r.data));
  }

  updateStatus(id: number, request: UpdateStatusRequest): Observable<Booking> {
    return this.http.patch<ApiResponse<Booking>>(`${API_BASE_URL}/bookings/${id}/status`, request)
      .pipe(map(r => r.data));
  }

  assignBooking(id: number, request: AssignBookingRequest): Observable<Booking> {
    return this.http.post<ApiResponse<Booking>>(`${API_BASE_URL}/bookings/${id}/assign`, request)
      .pipe(map(r => r.data));
  }

  getDashboardMetrics(): Observable<DashboardMetrics> {
    return this.http.get<ApiResponse<DashboardMetrics>>(`${API_BASE_URL}/dashboard`)
      .pipe(map(r => r.data));
  }
}
