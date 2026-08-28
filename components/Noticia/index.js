import React from 'react';
import { CardNoticia, TituloNoticia, ConteudoNoticia } from './estilo';

export default function Noticia({ titulo, conteudo }) {
  return (
    <CardNoticia>
      <TituloNoticia>{titulo}</TituloNoticia>
      <ConteudoNoticia>{conteudo}</ConteudoNoticia>
    </CardNoticia>
  );
}