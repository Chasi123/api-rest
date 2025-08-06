import { Component } from '@angular/core';
import { ClientesService } from '../../service/clientes.service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-lista-cliente',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './lista-cliente.component.html',
  styleUrl: './lista-cliente.component.css'
})
export class ListaClienteComponent {

  constructor(private servicioCliente: ClientesService) { }

  clientes: any[] = [];

  ngOnInit() {
    this.servicioCliente.leerclientes().subscribe(data => {
      this.clientes = Object.keys(data).map(key =>({
        id: key, ...data[key]
      }))
    })
  }

  eliminar(id: string): void {
    this.servicioCliente.eliminarCliente(id).subscribe(data => {
      this.clientes = this.clientes.filter(cliente => cliente.id != id )
    }, error => {
      console
    });
  }
}
