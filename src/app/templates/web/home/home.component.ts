
import { Component } from '@angular/core';

interface Employee {
  id: number;
  name: string;
  mobile: string;
  email: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  employees: Employee[] = [];

  employee: Employee = this.emptyEmployee();

  editingId: number | null = null;

  private nextId = 1;

  emptyEmployee(): Employee {
    return {
      id: 0,
      name: '',
      mobile: '',
      email: ''
    };
  }

  saveEmployee(): void {

    if (!this.employee.name.trim() ||
        !this.employee.mobile.trim() ||
        !this.employee.email.trim()) {
      return;
    }

    if (this.editingId !== null) {

      this.employees = this.employees.map(item =>
        item.id === this.editingId
          ? { ...this.employee, id: this.editingId }
          : item
      );

    } else {

      const newEmployee: Employee = {
        ...this.employee,
        id: this.nextId++
      };

      this.employees.push(newEmployee);
    }

    this.cancelEdit();
  }

  editEmployee(item: Employee): void {
    this.employee = { ...item };
    this.editingId = item.id;
  }

  deleteEmployee(id: number): void {

    if (confirm('Are you sure you want to delete this employee?')) {
      this.employees = this.employees.filter(
        item => item.id !== id
      );

      if (this.editingId === id) {
        this.cancelEdit();
      }
    }
  }

  cancelEdit(): void {
    this.employee = this.emptyEmployee();
    this.editingId = null;
  }
}
