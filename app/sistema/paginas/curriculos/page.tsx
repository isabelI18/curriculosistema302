'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { obterCurriculos, type Curriculo } from '@/lib/data';
import { Search, Plus, Eye, Mail, Phone } from 'lucide-react';

export default function CurriculosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const curriculos = obterCurriculos();

  const filteredCurriculos = useMemo(() => {
    if (!searchTerm) return curriculos;

    return curriculos.filter(curriculo =>
      curriculo.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      curriculo.cargoDesejado.toLowerCase().includes(searchTerm.toLowerCase()) ||
      curriculo.resumoProfissional.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [curriculos, searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Currículos</h1>
            <p className="text-gray-600 mt-1">
              {filteredCurriculos.length} currículo{filteredCurriculos.length !== 1 ? 's' : ''} encontrado{filteredCurriculos.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Button asChild>
            <Link href="/sistema/paginas/curriculos/novo">
              <Plus className="h-4 w-4 mr-2" />
              Novo Currículo
            </Link>
          </Button>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por nome, cargo ou resumo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Currículos Grid */}
        {filteredCurriculos.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum currículo encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm ? 'Tente ajustar sua busca.' : 'Comece criando seu primeiro currículo.'}
            </p>
            <Button asChild>
              <Link href="/sistema/paginas/curriculos/novo">
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeiro Currículo
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCurriculos.map((curriculo) => (
              <Card key={curriculo.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start space-x-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                      {curriculo.foto ? (
                        <Image
                          src={curriculo.foto}
                          alt={curriculo.nome}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                          <span className="text-blue-600 font-semibold text-lg">
                            {curriculo.nome.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg truncate">{curriculo.nome}</CardTitle>
                      <CardDescription className="truncate">
                        {curriculo.cargoDesejado}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {curriculo.resumoProfissional}
                  </p>

                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      <span className="truncate">{curriculo.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      <span>{curriculo.telefone}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {curriculo.habilidades.slice(0, 3).map((habilidade, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {habilidade}
                      </Badge>
                    ))}
                    {curriculo.habilidades.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{curriculo.habilidades.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xs text-gray-500">
                      Criado em {new Date(curriculo.criadoEm).toLocaleDateString('pt-BR')}
                    </span>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/sistema/paginas/curriculos/${curriculo.id}`}>
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalhes
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}