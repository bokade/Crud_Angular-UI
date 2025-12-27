import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company.model';
@Component({
  selector: 'app-company-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.css']
})
export class CompanyFormComponent implements OnInit {

  companyForm!: FormGroup;
  isEdit = false;
  companyId: string = '';

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.companyForm = this.fb.group({
      companyName: ['', Validators.required],
      establishedOn: ['', Validators.required],
      registrationNumber: ['', Validators.required],
      primaryContactFirstName: [''],
      primaryContactLastName: [''],
      primaryContactEmail: ['', Validators.email],
      primaryContactMobile: [''],
      website: [''],
      address1: [''],
      address2: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      isActive: [true]   // ✅ ADD THIS

    });

    // Check if edit mode
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
        this.companyId = params['id'];
        this.loadCompany(this.companyId);
      }
    });
  }

  loadCompany(id: string) {
    this.companyService.getCompanyById(id).subscribe(company => {
      this.companyForm.patchValue(company);
    });
  }

  submitForm() {
    if (this.companyForm.invalid) return;

    const company: Company = this.companyForm.value;

    if (this.isEdit) {
      this.companyService.updateCompany(this.companyId, company).subscribe(() => {
        alert('Company updated successfully');
        this.router.navigate(['/companies']);
      });
    } else {
      this.companyService.createCompany(company).subscribe(() => {
        alert('Company created successfully');
        this.companyForm.reset();
      });
    }
  }

}
