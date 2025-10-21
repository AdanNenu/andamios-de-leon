// SeccionA.js
import React from 'react';
import './EstiloSecciones.css';
import { motion } from 'framer-motion';
import { useEffect } from "react";

// Datos de productos separados arriba
const productos = [
  {
	titulo: 'Andamio para Cimbra Completo',
	descripcion: 'Sistema de cimbra listo para uso: marcos con crucetas, gatos/cabezales ajustables y vigas portantes. Para losas y vigas; armado y nivelación rápidos. Disponible en varias alturas y claros.',
	imagen: '/seccionB/1.png',
	mensajeWhatsapp: 'Hola, me interesa el Andamio para Cimbra Completo.\n¿Podrías darme más información?'
  },
  {
	titulo: 'Andamio para Cimbra',
	descripcion: 'Marco para cimbra 1.50 mts x 1.22 mts con crucetas en X. Ideal para apuntalar losas y vigas; compatible con gatos/cabezales y vigas portantes.',
	imagen: '/seccionB/2.png',
	mensajeWhatsapp: 'Hola, me interesa el Andamio para Cimbra (1.50 mts x 1.22 mts).\n¿Podrías darme más información?'
  },
  {
	titulo: 'Andamio para Cimbra',
	descripcion: 'Marco para cimbra 2.00 mts x 1.22 mts con crucetas en X. Ideal para apuntalamiento de losas y vigas; compatible con gatos, cabezales y vigas portantes.',
	imagen: '/seccionB/3.png',
	mensajeWhatsapp: 'Hola, me interesa el Andamio para Cimbra (2.00 mts x 1.22 mts).\n¿Podrías darme más información?'
  }
];

const SeccionB = () => {
	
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
        Cimbra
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

export default SeccionB;
