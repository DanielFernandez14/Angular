import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validator, Validators } from'@angular/forms'
import { FirstValueFromConfig } from 'rxjs/internal/firstValueFrom';


@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  nombre: string='';

  //Declaro una variable para guardar un formulario


  registerForm: FormGroup;
  formBuilder: FormBuilder

  constructor(formBuilder: FormBuilder){
    this.formBuilder = formBuilder
    //crear el formulario y estructurarlo (asignar validaciones, campos existentes)    
    this.registerForm = this.formBuilder.group({
      nombre: [
        //valor inicial
        '',
        //lista de validaciones 
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      mensaje: [
        ''
      ]
      }
    )
  }
  handleSubmit () {
    console.log(
      'El formulario de registro enviado es: '
    )
    this.registerForm.reset()
}
}

