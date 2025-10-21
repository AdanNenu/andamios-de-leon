// SeccionA.js
import React from 'react';
import './EstiloSecciones.css';
import { motion } from 'framer-motion';
import { useEffect } from "react";

// Datos de productos separados arriba
const productos = [
{
	titulo: 'Sets de Andamio Convencional',
	descripcion: ' Disponible en: 2.00 mts x 0.80 mts, 2.00 mts x 1.10 mts, 1.50 mts x 1.50 mts, 1.50 mts x 1.10 mts, 1.00 mts x 1.55 mts. Con escalera lateral integrada y pernos con seguro rápido que agilizan el armado y brindan estabilidad. Compatible con ruedas, gatos/niveladores y plataformas del sistema convencional. Ideal para albañilería, pintura y mantenimiento.',
	imagen: '/seccionA/0.png',
	mensajeWhatsapp: 'Hola, me interesa el Andamio Convencional.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Marco para Andamio',
	descripcion: 'Marco de 1.00 mts de alto por 1.55 mts de ancho.',
	imagen: '/seccionA/1.png',
	mensajeWhatsapp: 'Hola, me interesa el Marco 1.00 mts x 1.55 mts.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Andamio Banquetero',
	descripcion: 'Andamio  estrecho de 2.00 mts x 0.80 mts con marcos escalerilla y crucetas. Ideal para banquetas y pasillos. Ensamble rápido; compatible con ruedas, niveladores y plataformas convencionales.',
	imagen: '/seccionA/2.png',
	mensajeWhatsapp: 'Hola, me interesa el Andamio Banquetero 2.00 mts x 0.80 mts.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Barandal de Seguridad',
	descripcion: 'Barandal perimetral para andamio convencional, altura 1.00 mts. Diagonales que rigidizan y ganchos para fijarse a los marcos. Protege contra caídas y es compatible con plataformas de 2.00 mts.',
	imagen: '/seccionA/3.png',
	mensajeWhatsapp: 'Hola, me interesa el Barandal de Seguridad 2.00 mts x 1.00 mts.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Rueda para Andamio',
	descripcion: 'Rueda giratoria 8"x2" para andamio convencional. Espiga de inserción con plato reforzado y banda de hule con rodamientos para mover torres con seguridad.',
	imagen: '/seccionA/4.png',
	mensajeWhatsapp: 'Hola, me interesa la Rueda para Andamio 8" x 2".\n¿Podrías darme más información?'
  },
  {
	titulo: 'Gato Plano Nivelador',
	descripcion: 'Gato de tornillo para andamio convencional. Longitud 0.60 mts con placa base 0.15 x 0.15 mts y maneral tipo T para un ajuste fino en superficies irregulares. Compatible con marcos estándar.',
	imagen: '/seccionA/10.png',
	mensajeWhatsapp: 'Hola, me interesa el Gato Plano Nivelador 0.60 mts x 0.15 mts.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Amaca 3 y 4 mts',
	descripcion: 'Disponible en 4 mts x 0.60 mts y 3 mts x 0.60 mts. Plataforma colgante para fachada. Barandales y rodapié integrados; bases para malacate y líneas de vida.',
	imagen: '/seccionA/8.png',
	mensajeWhatsapp: 'Hola, me interesa la Amaca 3.00 mts x 0.60 mts.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Amaca 1.5 mts',
	descripcion: 'Plataforma colgante para fachada de 1.5 mts x 0.60 mts. Barandales y rodapié integrados; bases para malacate y líneas de vida.',
	imagen: '/seccionA/9.png',
	mensajeWhatsapp: 'Hola, me interesa la Amaca 1.5 mts x 0.60 mts.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Sets Crucetas para Andamio',
	descripcion: 'Crucetas que rigidizan torres de andamio convencional; acero con orejas perforadas para montaje rápido. Medidas: 250 cm, 226 cm, 198 cm y 169 cm.',
	imagen: '/seccionA/7.png',
	mensajeWhatsapp: 'Hola, me interesan las Crucetas para Andamio (250, 226, 198 y 169 cm).\n¿Podrías darme más información?'
  },
  {
	titulo: 'Escalera para Andamio',
	descripcion: 'Escalera metálica tipo pasarela con ganchos de fijación. Peldaños antiderrapantes para acceso seguro entre niveles; compatible con marcos convencionales.',
	imagen: '/seccionA/5.png',
	mensajeWhatsapp: 'Hola, me interesa la Escalera para Andamio.\n¿Podrías darme más información?'
  }
];

const SeccionA = () => {
	


return (
<div className="seccion fondo-repetido">
    <header className="header">
      <motion.img
        src="/logo.png"
        alt="Logo"
        className="logo-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      />
      <motion.h1
        className="titulo-convencional"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        Convencional
      </motion.h1>
    </header>

    <div className="productos">
      {productos.map((producto, index) => (
        <motion.div
          className="producto"
          key={index}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: index * 0.3, type: 'spring' }}
        >
          <div className="imagen">
            <img src={producto.imagen} alt={producto.titulo} />
          </div>

          {/* BOTÓN MOVIDO DENTRO DE CARACTERÍSTICAS */}
          <div className="caracteristicas">
            <h2>{producto.titulo}</h2>
            <p>{producto.descripcion}</p>
            <div className="boton">
              <a
                href={`https://wa.me/524775770721?text=${encodeURIComponent(producto.mensajeWhatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir Informes
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

};

export default SeccionA;
