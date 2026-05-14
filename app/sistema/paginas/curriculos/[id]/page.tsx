'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { obterCurriculoPorId } from '@/lib/data';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Building, GraduationCap, Award, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function CurriculoDetalhesPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const curriculo = obterCurriculoPorId(id);

  if (!curriculo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Currículo não encontrado</h1>
          <p className="text-gray-600 mb-6">O currículo que você está procurando não existe.</p>
          <Button asChild>
            <Link href="/sistema/paginas/curriculos">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar para Currículos
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" asChild>
            <Link href="/sistema/paginas/curriculos">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Link>
          </Button>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="h-4 w-4 mr-2" />
              Excluir
            </Button>
          </div>
        </div>

        {/* Perfil Principal */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
              <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                {curriculo.foto ? (
                  <Image
                    src={curriculo.foto}
                    alt={curriculo.nome}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-4xl">
                      {curriculo.nome.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{curriculo.nome}</h1>
                <p className="text-xl text-blue-600 font-medium mb-4">{curriculo.cargoDesejado}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-gray-400" />
                    {curriculo.email}
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-gray-400" />
                    {curriculo.telefone}
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium text-gray-400 mr-2">CPF:</span>
                    {curriculo.cpf}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                    Criado em {new Date(curriculo.criadoEm).toLocaleDateString('pt-BR')}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resumo Profissional */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Resumo Profissional
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{curriculo.resumoProfissional}</p>
          </CardContent>
        </Card>

        {/* Experiências Profissionais */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2" />
              Experiências Profissionais
            </CardTitle>
            <CardDescription>
              {curriculo.experiencias.length} experiência{curriculo.experiencias.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {curriculo.experiencias.map((experiencia, index) => (
              <div key={index}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{experiencia.cargo}</h3>
                    <p className="text-blue-600 font-medium">{experiencia.empresa}</p>
                  </div>
                  <Badge variant="outline" className="mt-2 md:mt-0">
                    {experiencia.periodo}
                  </Badge>
                </div>
                <p className="text-gray-700 leading-relaxed">{experiencia.descricao}</p>
                {index < curriculo.experiencias.length - 1 && <Separator className="mt-6" />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Formações Acadêmicas */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="h-5 w-5 mr-2" />
              Formações Acadêmicas
            </CardTitle>
            <CardDescription>
              {curriculo.formacoes.length} formação{curriculo.formacoes.length !== 1 ? 'ões' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {curriculo.formacoes.map((formacao, index) => (
              <div key={index}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{formacao.curso}</h3>
                    <p className="text-blue-600 font-medium">{formacao.instituicao}</p>
                  </div>
                  <div className="flex items-center space-x-2 mt-2 md:mt-0">
                    <Badge variant="outline">{formacao.periodo}</Badge>
                    <Badge variant="secondary">Concluído em {formacao.conclusao}</Badge>
                  </div>
                </div>
                {index < curriculo.formacoes.length - 1 && <Separator className="mt-6" />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Habilidades */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Habilidades
            </CardTitle>
            <CardDescription>
              {curriculo.habilidades.length} habilidade{curriculo.habilidades.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {curriculo.habilidades.map((habilidade, index) => (
                <Badge key={index} variant="default" className="text-sm py-1 px-3">
                  {habilidade}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}