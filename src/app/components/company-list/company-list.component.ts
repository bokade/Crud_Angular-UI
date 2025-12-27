import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company.model';

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './company-list.component.html',
  styleUrls: ['./company-list.component.css']
})
export class CompanyListComponent implements OnInit {

  companies: Company[] = [];
  companyNameSearch: string = '';
  registrationNumberSearch: string = '';
  pageIndex: number = 0;
  itemsPerPage: number = 10;
  totalRecords: number = 0;

  itemsPerPageOptions = [5, 10, 15, 20];

  constructor(private companyService: CompanyService, private router: Router) { }

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies() {
    this.companyService.getCompanies(this.companyNameSearch, this.registrationNumberSearch, this.pageIndex, this.itemsPerPage)
      .subscribe(data => {
        this.companies = data.companies;
        this.totalRecords = data.totalRecords;
      });
  }

  editCompany(company: Company) {
    this.router.navigate(['/save-company', company.id]);
  }

  deleteCompany(company: Company) {
    if (confirm('Are you sure to delete?')) {
      this.companyService.deleteCompany(company.id!).subscribe(() => {
        alert('Deleted successfully');
        this.loadCompanies();
      });
    }
  }

  changeItemsPerPage(count: number) {
    this.itemsPerPage = count;
    this.loadCompanies();
  }

  nextPage() {
    this.pageIndex++;
    this.loadCompanies();
  }

  prevPage() {
    if(this.pageIndex > 0){
      this.pageIndex--;
      this.loadCompanies();
    }
  }

  search() {
    this.pageIndex = 0;
    this.loadCompanies();
  }
}
