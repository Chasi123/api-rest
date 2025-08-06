import { Routes } from '@angular/router';
import { EmpleadosComponent } from './components/empleados/empleados.component';
import { HomeComponent } from './pages/home/home.component';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { ListaClienteComponent } from './components/lista-cliente/lista-cliente.component';
import { ActualizarComponent } from './components/actualizar/actualizar.component';
import { autenticaGuard } from './guards/autentica.guard';
import { LoginComponent } from './components/login/login.component';
import { PruebaComponent } from './components/prueba/prueba.component';
import { RegistroUsuariosComponent } from './components/registro-usuarios/registro-usuarios.component';
import { registroUsuarioGuard } from './guards/registro-usuario.guard';
import { loginCanMatchGuard } from './guards/login-can-match.guard';


export const routes: Routes = [
    {path :'empleados', component: EmpleadosComponent, canActivate:[autenticaGuard]},
    {path :'clientes', component: ListaClienteComponent},
    {path :'login', component: LoginComponent, canMatch:[loginCanMatchGuard]},
    {path :'prueba', component: PruebaComponent},
    {path :'formulario', component: ClientesComponent},
    {path :'home', component: HomeComponent},
    {path: 'clientes/:id', component: ActualizarComponent},
    {path: 'registroUsuario', component: RegistroUsuariosComponent, canDeactivate:[registroUsuarioGuard]}
];
