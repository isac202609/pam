import React from 'react';
import Titulo from '../Titulo';
import Noticia from '../Noticia';
import { ContainerTela, SecaoNoticias } from './estilo';

export default function TelaInicial() {
  const listaNoticias = [
    {
      id: 1,
      titulo: 'Grande final do campeonato é confirmada para o próximo domingo',
      conteudo: 'Os dois times entram em campo em busca do título nacional. A expectativa é de estádio lotado.'
    },
    {
      id: 2,
      titulo: 'Novo reforço desembarca na cidade para assinar contrato',
      conteudo: 'O atacante passou pelos exames médicos e deve ser anunciado oficialmente ainda hoje.'
    }
  ];

  return (
    <ContainerTela>
      <Titulo />
      <SecaoNoticias>
        <h2>Últimas Notícias</h2>
        {listaNoticias.map((item) => (
          <Noticia 
            key={item.id} 
            titulo={item.titulo} 
            conteudo={item.conteudo} 
          />
        ))}
      </SecaoNoticias>
    </ContainerTela>
  );
}