import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Company } from '../models/company.model';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  private baseUrl = 'http://localhost:8080/api/companies';

  constructor(private http: HttpClient) { }

  createCompany(company: Company): Observable<any> {
    return this.http.post(`${this.baseUrl}/create-company`, company);
  }

  updateCompany(id: string, company: Company): Observable<any> {
    return this.http.put(`${this.baseUrl}/update-company/${id}`, company);
  }

  getCompanyById(id: string): Observable<Company> {
    return this.http.get<Company>(`${this.baseUrl}/get-company/${id}`);
  }

  getCompanies(companyName: string = '', registrationNumber: string = '', pageIndex: number = 0, itemsPerPage: number = 10): Observable<any> {
    let params = new HttpParams()
      .set('companyName', companyName)
      .set('registrationNumber', registrationNumber)
      .set('pageIndex', pageIndex)
      .set('itemsPerPage', itemsPerPage);
    return this.http.get<any>(`${this.baseUrl}/get-companies`, { params });
  }

  deleteCompany(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete-company/${id}`);
  }
}
