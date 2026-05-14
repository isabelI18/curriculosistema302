'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const curriculoSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  telefone: z.string().min(10, 'Telefone deve ter pelo menos 10 dígitos'),
  endereco: z.string().min(5, 'Endereço deve ter pelo menos 5 caracteres'),
  objetivo: z.string().min(10, 'Objetivo deve ter pelo menos 10 caracteres'),
  experiencia: z.array(z.object({
    empresa: z.string().min(1, 'Empresa é obrigatória'),
    cargo: z.string().min(1, 'Cargo é obrigatório'),
    periodo: z.string().min(1, 'Período é obrigatório'),
    descricao: z.string().min(10, 'Descrição deve ter pelo menos 10 caracteres')
  })).min(1, 'Adicione pelo menos uma experiência'),
  educacao: z.array(z.object({
    instituicao: z.string().min(1, 'Instituição é obrigatória'),
    curso: z.string().min(1, 'Curso é obrigatório'),
    periodo: z.string().min(1, 'Período é obrigatório'),
    conclusao: z.string().min(4, 'Ano de conclusão é obrigatório')
  })).min(1, 'Adicione pelo menos uma formação'),
  habilidades: z.array(z.string()).min(1, 'Adicione pelo menos uma habilidade'),
  idiomas: z.array(z.string()).min(1, 'Adicione pelo menos um idioma')
});

type CurriculoForm = z.infer<typeof curriculoSchema>;

export default function CurriculoForm() {
  const [experiencias, setExperiencias] = useState([{ empresa: '', cargo: '', periodo: '', descricao: '' }]);
  const [educacoes, setEducacoes] = useState([{ instituicao: '', curso: '', periodo: '', conclusao: '' }]);
  const [habilidades, setHabilidades] = useState(['']);
  const [idiomas, setIdiomas] = useState(['']);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<CurriculoForm>({
    resolver: zodResolver(curriculoSchema),
    defaultValues: {
      experiencia: experiencias,
      educacao: educacoes,
      habilidades,
      idiomas
    }
  });

  const onSubmit = (data: CurriculoForm) => {
    console.log('Currículo enviado:', data);
    alert('Currículo enviado com sucesso!');
  };

  const adicionarExperiencia = () => {
    const novasExperiencias = [...experiencias, { empresa: '', cargo: '', periodo: '', descricao: '' }];
    setExperiencias(novasExperiencias);
    setValue('experiencia', novasExperiencias);
  };

  const adicionarEducacao = () => {
    const novasEducacoes = [...educacoes, { instituicao: '', curso: '', periodo: '', conclusao: '' }];
    setEducacoes(novasEducacoes);
    setValue('educacao', novasEducacoes);
  };

  const adicionarHabilidade = () => {
    const novasHabilidades = [...habilidades, ''];
    setHabilidades(novasHabilidades);
    setValue('habilidades', novasHabilidades);
  };

  const adicionarIdioma = () => {
    const novosIdiomas = [...idiomas, ''];
    setIdiomas(novosIdiomas);
    setValue('idiomas', novosIdiomas);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Criar Currículo</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Informações Pessoais */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Informações Pessoais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
              <input
                {...register('nome')}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Seu nome completo"
              />
              {errors.nome && <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                {...register('email')}
                type="email"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="seu@email.com"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
              <input
                {...register('telefone')}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="(11) 99999-9999"
              />
              {errors.telefone && <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
              <input
                {...register('endereco')}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Cidade, Estado"
              />
              {errors.endereco && <p className="text-red-500 text-sm mt-1">{errors.endereco.message}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Objetivo Profissional</label>
            <textarea
              {...register('objetivo')}
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Descreva seu objetivo profissional..."
            />
            {errors.objetivo && <p className="text-red-500 text-sm mt-1">{errors.objetivo.message}</p>}
          </div>
        </div>

        {/* Experiência Profissional */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Experiência Profissional</h2>
          {experiencias.map((_, index) => (
            <div key={index} className="mb-6 p-4 bg-white rounded-md border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  {...register(`experiencia.${index}.empresa`)}
                  placeholder="Empresa"
                  className="p-2 border border-gray-300 rounded-md"
                />
                <input
                  {...register(`experiencia.${index}.cargo`)}
                  placeholder="Cargo"
                  className="p-2 border border-gray-300 rounded-md"
                />
                <input
                  {...register(`experiencia.${index}.periodo`)}
                  placeholder="Período (ex: 2020-2023)"
                  className="p-2 border border-gray-300 rounded-md"
                />
              </div>
              <textarea
                {...register(`experiencia.${index}.descricao`)}
                placeholder="Descrição das atividades..."
                rows={3}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={adicionarExperiencia}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            + Adicionar Experiência
          </button>
        </div>

        {/* Educação */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Educação</h2>
          {educacoes.map((_, index) => (
            <div key={index} className="mb-6 p-4 bg-white rounded-md border">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  {...register(`educacao.${index}.instituicao`)}
                  placeholder="Instituição"
                  className="p-2 border border-gray-300 rounded-md"
                />
                <input
                  {...register(`educacao.${index}.curso`)}
                  placeholder="Curso"
                  className="p-2 border border-gray-300 rounded-md"
                />
                <input
                  {...register(`educacao.${index}.periodo`)}
                  placeholder="Período"
                  className="p-2 border border-gray-300 rounded-md"
                />
                <input
                  {...register(`educacao.${index}.conclusao`)}
                  placeholder="Ano de Conclusão"
                  className="p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={adicionarEducacao}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            + Adicionar Formação
          </button>
        </div>

        {/* Habilidades */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Habilidades</h2>
          {habilidades.map((_, index) => (
            <input
              key={index}
              {...register(`habilidades.${index}`)}
              placeholder="Ex: JavaScript, React, Node.js..."
              className="w-full mb-2 p-2 border border-gray-300 rounded-md"
            />
          ))}
          <button
            type="button"
            onClick={adicionarHabilidade}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            + Adicionar Habilidade
          </button>
        </div>

        {/* Idiomas */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Idiomas</h2>
          {idiomas.map((_, index) => (
            <input
              key={index}
              {...register(`idiomas.${index}`)}
              placeholder="Ex: Inglês - Fluente, Espanhol - Intermediário..."
              className="w-full mb-2 p-2 border border-gray-300 rounded-md"
            />
          ))}
          <button
            type="button"
            onClick={adicionarIdioma}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            + Adicionar Idioma
          </button>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-green-500 text-white px-8 py-3 rounded-md hover:bg-green-600 text-lg font-semibold"
          >
            Criar Currículo
          </button>
        </div>
      </form>
    </div>
  );
}