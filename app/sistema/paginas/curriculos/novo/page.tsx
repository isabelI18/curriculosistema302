
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import * as yup from 'yup';

import { salvarCurriculo } from '@/lib/data';

import { toast } from 'sonner';

import {
  Plus,
  Trash2,
  Upload,
  ArrowLeft,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Button } from '@/components/ui/button';

import { Input } from '@/components/ui/input';

import { Label } from '@/components/ui/label';

import { Textarea } from '@/components/ui/textarea';

// ===============================
// Schema
// ===============================

const schema = yup.object().shape({
  nome: yup
    .string()
    .required('Nome é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres'),

  cargoDesejado: yup
    .string()
    .required('Cargo desejado é obrigatório')
    .min(3, 'Cargo deve ter pelo menos 3 caracteres'),

  email: yup
    .string()
    .email('Email inválido')
    .required('Email é obrigatório'),

  telefone: yup
    .string()
    .required('Telefone é obrigatório')
    .matches(
      /^\(\d{2}\)\s\d{5}-\d{4}$/,
      'Telefone deve estar no formato (XX) XXXXX-XXXX'
    ),

  cpf: yup
    .string()
    .required('CPF é obrigatório')
    .matches(
      /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
      'CPF deve estar no formato XXX.XXX.XXX-XX'
    ),

  resumoProfissional: yup
    .string()
    .required('Resumo profissional é obrigatório')
    .min(50, 'Resumo deve ter pelo menos 50 caracteres'),

  experiencias: yup
    .array()
    .of(
      yup.object().shape({
        empresa: yup.string().required('Empresa é obrigatória'),
        cargo: yup.string().required('Cargo é obrigatório'),
        periodo: yup.string().required('Período é obrigatório'),
        descricao: yup
          .string()
          .required('Descrição é obrigatória')
          .min(
            20,
            'Descrição deve ter pelo menos 20 caracteres'
          ),
      })
    )
    .required()
    .min(
      1,
      'Adicione pelo menos uma experiência profissional'
    ),

  formacoes: yup
    .array()
    .of(
      yup.object().shape({
        instituicao: yup
          .string()
          .required('Instituição é obrigatória'),

        curso: yup.string().required('Curso é obrigatório'),

        periodo: yup
          .string()
          .required('Período é obrigatório'),

        conclusao: yup
          .string()
          .required(
            'Ano de conclusão é obrigatório'
          ),
      })
    )
    .required()
    .min(
      1,
      'Adicione pelo menos uma formação acadêmica'
    ),

  habilidades: yup
    .array()
    .of(
      yup.object().shape({
        nome: yup
          .string()
          .required('Habilidade é obrigatória'),
      })
    )
    .required()
    .min(1, 'Adicione pelo menos uma habilidade'),
});

// ===============================
// Types
// ===============================

type FormData = {
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;

  experiencias: {
    empresa: string;
    cargo: string;
    periodo: string;
    descricao: string;
  }[];

  formacoes: {
    instituicao: string;
    curso: string;
    periodo: string;
    conclusao: string;
  }[];

  habilidades: {
    nome: string;
  }[];
};

// ===============================
// Component
// ===============================

export default function NovoCurriculoPage() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: 'onChange',

    defaultValues: {
      nome: '',
      cargoDesejado: '',
      email: '',
      telefone: '',
      cpf: '',
      resumoProfissional: '',

      experiencias: [
        {
          empresa: '',
          cargo: '',
          periodo: '',
          descricao: '',
        },
      ],

      formacoes: [
        {
          instituicao: '',
          curso: '',
          periodo: '',
          conclusao: '',
        },
      ],

      habilidades: [
        {
          nome: '',
        },
      ],
    },
  });

  // ===============================
  // Field Arrays
  // ===============================

  const {
    fields: experienciaFields,
    append: appendExperiencia,
    remove: removeExperiencia,
  } = useFieldArray({
    control,
    name: 'experiencias',
  });

  const {
    fields: formacaoFields,
    append: appendFormacao,
    remove: removeFormacao,
  } = useFieldArray({
    control,
    name: 'formacoes',
  });

  const {
    fields: habilidadeFields,
    append: appendHabilidade,
    remove: removeHabilidade,
  } = useFieldArray({
    control,
    name: 'habilidades',
  });

  // ===============================
  // Submit
  // ===============================

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      const foto = '/avatars/avatar-default.jpg';

      const curriculo = salvarCurriculo({
        ...data,
        habilidades: data.habilidades.map(
          (h) => h.nome
        ),
        foto,
      });

      toast.success(
        'Currículo criado com sucesso!',
        {
          description: `${data.nome} foi adicionado à base de dados.`,
        }
      );

      router.push(
        `/sistema/paginas/curriculos/${curriculo.id}`
      );
    } catch (error) {
      toast.error('Erro ao criar currículo', {
        description:
          'Ocorreu um erro inesperado.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===============================
  // JSX
  // ===============================

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Novo Currículo
            </h1>

            <p className="text-gray-600 mt-1">
              Preencha todas as informações abaixo
            </p>
          </div>

          <Button variant="outline" asChild>
            <Link href="/sistema/paginas/curriculos">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Link>
          </Button>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8"
        >
          {/* Informações Pessoais */}

          <Card>
            <CardHeader>
              <CardTitle>
                Informações Pessoais
              </CardTitle>

              <CardDescription>
                Dados básicos para identificação
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nome */}

                <div className="space-y-2">
                  <Label htmlFor="nome">
                    Nome Completo *
                  </Label>

                  <Input
                    id="nome"
                    {...register('nome')}
                    placeholder="Digite seu nome completo"
                  />

                  {errors.nome && (
                    <p className="text-sm text-red-500">
                      {errors.nome.message}
                    </p>
                  )}
                </div>

                {/* Cargo */}

                <div className="space-y-2">
                  <Label htmlFor="cargoDesejado">
                    Cargo Desejado *
                  </Label>

                  <Input
                    id="cargoDesejado"
                    {...register('cargoDesejado')}
                    placeholder="Ex: Desenvolvedor Full Stack"
                  />

                  {errors.cargoDesejado && (
                    <p className="text-sm text-red-500">
                      {
                        errors.cargoDesejado
                          .message
                      }
                    </p>
                  )}
                </div>

                {/* Email */}

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email *
                  </Label>

                  <Input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="seu@email.com"
                  />

                  {errors.email && (
                    <p className="text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Telefone */}

                <div className="space-y-2">
                  <Label htmlFor="telefone">
                    Telefone *
                  </Label>

                  <Input
                    id="telefone"
                    {...register('telefone')}
                    placeholder="(11) 99999-9999"
                  />

                  {errors.telefone && (
                    <p className="text-sm text-red-500">
                      {
                        errors.telefone
                          .message
                      }
                    </p>
                  )}
                </div>

                {/* CPF */}

                <div className="space-y-2">
                  <Label htmlFor="cpf">
                    CPF *
                  </Label>

                  <Input
                    id="cpf"
                    {...register('cpf')}
                    placeholder="123.456.789-00"
                  />

                  {errors.cpf && (
                    <p className="text-sm text-red-500">
                      {errors.cpf.message}
                    </p>
                  )}
                </div>

                {/* Foto */}

                <div className="space-y-2">
                  <Label htmlFor="foto">
                    Foto (Opcional)
                  </Label>

                  <div className="flex items-center space-x-4">
                    <Input
                      id="foto"
                      type="file"
                      accept="image/*"
                      className="hidden"
                    />

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        document
                          .getElementById(
                            'foto'
                          )
                          ?.click()
                      }
                    >
                      <Upload className="h-4 w-4 mr-2" />

                      Escolher Foto
                    </Button>

                    <span className="text-sm text-gray-500">
                      Upload fake implementado
                    </span>
                  </div>
                </div>
              </div>

              {/* Resumo */}

              <div className="space-y-2">
                <Label htmlFor="resumoProfissional">
                  Resumo Profissional *
                </Label>

                <Textarea
                  id="resumoProfissional"
                  {...register(
                    'resumoProfissional'
                  )}
                  placeholder="Descreva sua experiência profissional..."
                  rows={4}
                />

                {errors.resumoProfissional && (
                  <p className="text-sm text-red-500">
                    {
                      errors
                        .resumoProfissional
                        .message
                    }
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
} 
