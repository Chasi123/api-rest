import { Component } from '@angular/core';
import { FormularioClienteComponent } from "../../components/formulario-cliente/formulario-cliente.component";

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [FormularioClienteComponent],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent {

}
