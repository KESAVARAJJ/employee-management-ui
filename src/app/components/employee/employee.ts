 import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import * as XLSX from 'xlsx';

import { saveAs } from 'file-saver';

import jsPDF from 'jspdf';

import autoTable from 'jspdf-autotable';

import { EmployeeService } from '../../services/employee';

import { Employee } from '../../models/employee';



@Component({

  selector: 'app-employee',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './employee.html',

  styleUrl: './employee.css'

})

export class EmployeeComponent implements OnInit {



  employees: Employee[] = [];



  employee: Employee = {

    name: '',

    email: '',

    department: ''

  };



  isEditMode = false;



  editEmployeeId: number | null = null;



  constructor(private employeeService: EmployeeService) {}



  ngOnInit(): void {

    this.loadEmployees();

  }



  // LOAD EMPLOYEES

  loadEmployees(): void {

    this.employeeService.getEmployees().subscribe({



      next: (data) => {

        this.employees = data;
      },



      error: (err) => {

        console.log(err);

      }

    });

  }



  // SUBMIT

  onSubmit(): void {

    if (this.isEditMode) {

      this.updateEmployee();

    }

    else {

      this.addEmployee();

    }

  }



  // ADD EMPLOYEE

  addEmployee(): void {



    const employeeData = {

      name: this.employee.name,

      email: this.employee.email,

      department: this.employee.department

    };



    this.employeeService.addEmployee(employeeData).subscribe({



      next: (response) => {



        this.employees.push(response);



        this.resetForm();

      },



      error: (err) => {

        console.log(err);

      }

    });

  }



  // EDIT EMPLOYEE

  editEmployee(emp: Employee): void {



    this.employee = {

      id: emp.id,

      name: emp.name,

      email: emp.email,

      department: emp.department

    };



    this.editEmployeeId = emp.id ?? null;



    this.isEditMode = true;

  }



  // UPDATE EMPLOYEE

  updateEmployee(): void {



    if (this.editEmployeeId === null) return;



    const updatedData = {

      name: this.employee.name,

      email: this.employee.email,

      department: this.employee.department

    };



    this.employeeService

      .updateEmployee(this.editEmployeeId, updatedData)

      .subscribe({



        next: (response) => {



          const index = this.employees.findIndex(

            emp => emp.id === this.editEmployeeId

          );



          if (index !== -1) {

            this.employees[index] = response;

          }



          this.resetForm();

        },



        error: (err) => {

          console.log(err);

        }

      });

  }



  // DELETE EMPLOYEE

  deleteEmployee(id?: number): void {



    if (!id) return;



    this.employeeService.deleteEmployee(id).subscribe({



      next: () => {



        this.employees = this.employees.filter(

          emp => emp.id !== id

        );

      },



      error: (err) => {

        console.log(err);

      }

    });

  }



  // RESET FORM

  resetForm(): void {



    this.employee = {

      name: '',

      email: '',

      department: ''

    };



    this.isEditMode = false;



    this.editEmployeeId = null;

  }



  // EXPORT TO EXCEL

  exportToExcel(): void {



    const worksheet: XLSX.WorkSheet =

      XLSX.utils.json_to_sheet(this.employees);



    const workbook: XLSX.WorkBook = {

      Sheets: { Employees: worksheet },

      SheetNames: ['Employees']

    };



    const excelBuffer: any = XLSX.write(

      workbook,

      {

        bookType: 'xlsx',

        type: 'array'

      }

    );



    const data: Blob = new Blob(

      [excelBuffer],

      {

        type:

          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'

      }

    );



    saveAs(data, 'employees.xlsx');

  }



  // EXPORT TO PDF

  exportToPDF(): void {

  const doc = new jsPDF();

  doc.text('Employee Management Report', 14, 15);

  autoTable(doc, {

    head: [['ID', 'Name', 'Email', 'Department']],

    body: this.employees.map(emp => [

      emp.id ?? '',

      emp.name,

      emp.email,

      emp.department

    ])

  });

  doc.save('employees.pdf');

}

}