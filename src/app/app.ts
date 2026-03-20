import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // Datos personales
  nombreCompleto = 'Sebastian Alejandro Alvarez Tito';
  carrera = 'Analisis de Sistema Empresarial';
  semestre = '3er ciclo';
  edad = '21 años';
  email = 'sebastian.alvarez@vallegrande.edu.pe';
  telefono = '+51 987 654 321';
  ciudad = 'Lima - Asia';
  github = 'https://github.com/sebastian-dev';
  linkedin = 'https://linkedin.com/in/sebastian-alvarez';

  // Sobre mí
  sobreMi = 'Estudiante apasionado de Análisis de Sistemas Empresariales con interés en el desarrollo de soluciones tecnológicas innovadoras. Busco aplicar mis conocimientos en programación y bases de datos para optimizar procesos empresariales. Mi objetivo profesional es convertirme en un desarrollador full-stack especializado en arquitecturas cloud y automatización de procesos.';

  // Skills
  skills = ['HTML', 'CSS', 'TypeScript', 'Angular', 'JavaScript', 'Python', 'MySQL', 'Tailwind', 'AWS'];

  // Formación Académica
  formacion = {
    carrera: 'Analisis de Sistema Empresarial',
    institucion: 'Valle Grande ',
    certificaciones: 'Certificación de Python'
  };

  // Proyectos
  proyecto = {
    nombre: 'MegaCorPeru',
    descripcion: 'Plataforma web para reserva de productos tecnológicos, permitiendo a usuarios gestionar pedidos y disponibilidad de inventario en tiempo real.',
    tecnologias: 'HTML, Tailwind, JavaScript, MySQL, Python, AWS'
  };

  // Estado de interactividad
  mostrarInfoAdicional = false;
  modoOscuro = false;
  
  // Frases profesionales dinámicas
  frases = [
    '💡 "Transformando ideas en soluciones tecnológicas"',
    '🚀 "Apasionado por la innovación y el desarrollo de software"',
    '📚 "Aprendiendo cada día para construir un mejor futuro digital"',
    '🎯 "Especialista en soluciones empresariales con tecnología"',
    '💻 "Código limpio, soluciones efectivas"'
  ];
  
  indiceFrase = 0;
  fraseActual = this.frases[0];

  // Métodos de interactividad
  toggleInfoAdicional() {
    this.mostrarInfoAdicional = !this.mostrarInfoAdicional;
  }

  toggleModoOscuro() {
    this.modoOscuro = !this.modoOscuro;
  }

  cambiarFrase() {
    this.indiceFrase = (this.indiceFrase + 1) % this.frases.length;
    this.fraseActual = this.frases[this.indiceFrase];
  }
}