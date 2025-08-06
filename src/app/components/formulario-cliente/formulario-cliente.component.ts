import { Component } from '@angular/core';
import { ClientesService } from '../../service/clientes.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-cliente',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-cliente.component.html',
  styleUrl: './formulario-cliente.component.css'
})
export class FormularioClienteComponent {

  constructor(private servicioCliente: ClientesService) { }

  nombre: string = '';
  direccion: string = '';
  email: string = '';


  agregarCliente(formulario: any) {
    this.servicioCliente.guardarCliente(formulario.value).subscribe(() => {
      window.location.reload();
    })
  }


}
