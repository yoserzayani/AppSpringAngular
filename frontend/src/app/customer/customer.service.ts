import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

@Injectable({ providedIn: 'root' })
export class CustomerService {
  constructor(private http: HttpClient) {}

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>('http://localhost:8080/api/business/customers');
  }

  getCustomer(id: string): Observable<Customer> {
    return this.http.get<Customer>(`http://localhost:8080/api/business/customers/${id}`);
  }

  createCustomer(data: { name: string; email?: string; phone?: string; address?: string }): Observable<Customer> {
    return this.http.post<Customer>('http://localhost:8080/api/business/customers', data);
  }

  updateCustomer(id: string, data: { name: string; email?: string; phone?: string; address?: string }): Observable<Customer> {
    return this.http.put<Customer>(`http://localhost:8080/api/business/customers/${id}`, data);
  }

  deleteCustomer(id: string): Observable<void> {
    return this.http.delete<void>(`http://localhost:8080/api/business/customers/${id}`);
  }
}
