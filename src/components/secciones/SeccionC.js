// SeccionA.js
import React from 'react';
import './EstiloSecciones.css';
import { motion } from 'framer-motion';
import { useEffect } from "react";

// Datos de productos separados arriba
const productos = [
  {
	titulo: 'Andamio Multidireccional Completo',
    descripcion: 'Sistema modular con roseta. Ensamble rápido y estable para obra e industria.',
	imagen: '/seccionC/1.png',
	mensajeWhatsapp: 'Hola, me interesa el Andamio Multidireccional Completo.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Gato Nivelador en U Galvanizado',
	descripcion: 'Cabezal en U para andamio multidireccional con acabado galvanizado. Ajuste fino con husillo roscado y tuerca tipo T; apertura 100–150 mm y recorrido 0.50–0.75 mts.',
	imagen: '/seccionC/2.png',
	mensajeWhatsapp: 'Hola, me interesa el Gato Nivelador en U Galvanizado.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Gato Nivelador Plano',
	descripcion: 'Base jack plano para andamio multidireccional. Husillo roscado con tuerca tipo T para nivelación y placa perforada para apoyo/anclaje. Husillo 0.50–0.75 mts y placa 120–150 mm. Acabado a confirmar.',
	imagen: '/seccionC/3.png',
	mensajeWhatsapp: 'Hola, me interesa el Gato Nivelador Plano.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Puntal Telescópico Ajustable',
	descripcion: 'Puntal metálico para apuntalamiento con collar de ajuste y placas perforadas. Uso en cimbra y andamio multidireccional. Alturas disponibles: 1.80–3.50 mts y 2.00–4.00 mts; acabado pintado o galvanizado (a confirmar).',
	imagen: '/seccionC/4.png',
	mensajeWhatsapp: 'Hola, me interesa el Puntal Telescópico Ajustable.\n¿Podrías darme más información?'
  },
 {
  "titulo": "Abrazadera Giratoria para Andamio",
  "descripcion": "Abrazadera metálica giratoria utilizada para unir tubos de andamio en diferentes ángulos. Fabricada en acero galvanizado para alta resistencia y durabilidad. Permite una conexión firme y segura en estructuras temporales.",
  "imagen": "/seccionC/5.png",
  "mensajeWhatsapp": "Hola, me interesa la Abrazadera Giratoria para Andamio.\n¿Podrías darme más información?"
},
{
  "titulo": "Abrazadera Fija para Andamio",
  "descripcion": "Abrazadera metálica fija diseñada para unir tubos de andamio en ángulo recto. Fabricada en acero galvanizado, ofrece alta resistencia y seguridad estructural. Ideal para conexiones firmes en sistemas de andamio tradicionales.",
  "imagen": "/seccionC/6.png",
  "mensajeWhatsapp": "Hola, me interesa la Abrazadera Fija para Andamio.\n¿Podrías darme más información?"
},
  {
   titulo: 'Plataforma Galvanizada',
   descripcion: 'Plataforma de acero galvanizado para andamios. Superficie perforada para mayor estabilidad y seguridad. Ideal para aplicaciones industriales y de construcción.',
   imagen: '/seccionC/7.png',
   mensajeWhatsapp: 'Hola, me interesa la Plataforma Galvanizada.\n¿Podrías darme más información?'
  }
];


const SeccionC = () => {
	
	useEffect(() => {
	  window.scrollTo(0, 0);
	}, []);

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
        Multidireccional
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

export default SeccionC;
