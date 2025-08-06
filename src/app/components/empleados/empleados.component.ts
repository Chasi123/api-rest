import { Component } from '@angular/core';
import { EmpleadosService } from '../../service/empleados.service';
import { Empleado } from '../../../interface/empleados';
import { ListaClienteComponent } from "../lista-cliente/lista-cliente.component";

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [ListaClienteComponent],
  templateUrl: './empleados.component.html',
  styleUrl: './empleados.component.css'
})
export class EmpleadosComponent {

  constructor(private servicioEmpelado: EmpleadosService){}

  empleados: Empleado[]=[];

  ngOnInit(){
    this.servicioEmpelado.getEmpleados().subscribe(data =>{
      this.empleados=data.items;
    })
  }

}
