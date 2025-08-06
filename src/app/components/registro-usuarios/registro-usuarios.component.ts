import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProfesionPipe } from '../../pipes/profesion.pipe';
import { EdadPipe } from '../../pipes/edad.pipe';

@Component({
  selector: 'app-registro-usuarios',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, ProfesionPipe,EdadPipe ],
  templateUrl: './registro-usuarios.component.html',
  styleUrl: './registro-usuarios.component.css'
})
export class RegistroUsuariosComponent {

  enviado: boolean = false;
fb = inject(FormBuilder);
  registroForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    profesion: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
  })

  registrar(){
    if (this.registroForm.valid){
      this.enviado = true;
      console.log('registro exitoso', this.registroForm.value);
      alert('Regsitro exitoso');
    }else{
      this.registroForm.markAllAsTouched();
    }
  }

  camposSinLlenar() {
    return !this.enviado && Object.values(this.registroForm).some(valor => valor.trim?.() !== '')
  }


}
