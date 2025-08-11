'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Building, 
  Mail, 
  Phone, 
  MapPin,
  Edit,
  Save,
  X,
  Shield,
  CreditCard,
  Star
} from 'lucide-react'

export default function PerfilPage() {
  const { usuario, cliente } = useAuth()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    nome: usuario?.nome || '',
    email: usuario?.email || '',
    telefone: usuario?.telefone || '',
    contato_principal: cliente?.contato_principal || '',
    email_comercial: cliente?.email_comercial || ''
  })

  const handleSave = async () => {
    // Implementar salvamento
    setEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      nome: usuario?.nome || '',
      email: usuario?.email || '',
      telefone: usuario?.telefone || '',
      contato_principal: cliente?.contato_principal || '',
      email_comercial: cliente?.email_comercial || ''
    })
    setEditing(false)
  }

  if (!usuario || !cliente) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-96 bg-gray-200 rounded-lg"></div>
            <div className="h-96 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meu Perfil</h1>
          <p className="text-gray-600 mt-1">
            Gerencie suas informações pessoais e empresariais
          </p>
        </div>

        <div className="flex items-center gap-3">
          {editing ? (
            <>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancelar
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Salvar
              </Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar Perfil
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações Pessoais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Informações Pessoais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Completo
              </label>
              {editing ? (
                <Input
                  value={formData.nome}
                  onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                />
              ) : (
                <p className="text-gray-900">{usuario.nome}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              {editing ? (
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              ) : (
                <p className="text-gray-900">{usuario.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefone
              </label>
              {editing ? (
                <Input
                  value={formData.telefone}
                  onChange={(e) => setFormData(prev => ({ ...prev, telefone: e.target.value }))}
                />
              ) : (
                <p className="text-gray-900">{usuario.telefone || 'Não informado'}</p>
              )}
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-700">Conta Verificada</span>
              </div>
              <p className="text-xs text-gray-500">
                Sua conta foi verificada e está ativa desde {' '}
                {new Date(usuario.created_at).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Informações da Empresa */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Informações da Empresa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Razão Social
              </label>
              <p className="text-gray-900">{cliente.razao_social}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Fantasia
              </label>
              <p className="text-gray-900">{cliente.nome_fantasia || 'Não informado'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CNPJ
              </label>
              <p className="text-gray-900">{cliente.cnpj}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Inscrição Estadual
              </label>
              <p className="text-gray-900">{cliente.inscricao_estadual || 'Não informado'}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Endereço
              </label>
              <p className="text-gray-900">
                {cliente.endereco}, {cliente.numero}
                {cliente.complemento && `, ${cliente.complemento}`}
              </p>
              <p className="text-gray-900">
                {cliente.bairro}, {cliente.cidade} - {cliente.uf}
              </p>
              <p className="text-gray-900">CEP: {cliente.cep}</p>
            </div>
          </CardContent>
        </Card>

        {/* Informações Comerciais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Informações Comerciais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Limite de Crédito
                </label>
                <p className="text-xl font-bold text-green-600">
                  {cliente.limite_credito.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cashback Disponível
                </label>
                <p className="text-xl font-bold text-orange-600">
                  {cliente.cashback_disponivel.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contato Principal
              </label>
              {editing ? (
                <Input
                  value={formData.contato_principal}
                  onChange={(e) => setFormData(prev => ({ ...prev, contato_principal: e.target.value }))}
                />
              ) : (
                <p className="text-gray-900">{cliente.contato_principal || 'Não informado'}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Comercial
              </label>
              {editing ? (
                <Input
                  type="email"
                  value={formData.email_comercial}
                  onChange={(e) => setFormData(prev => ({ ...prev, email_comercial: e.target.value }))}
                />
              ) : (
                <p className="text-gray-900">{cliente.email_comercial || 'Não informado'}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Status da Conta */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Status da Conta
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Status da Conta:</span>
              <Badge variant={cliente.ativo ? 'default' : 'destructive'}>
                {cliente.ativo ? 'Ativa' : 'Inativa'}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span>Cliente desde:</span>
              <span className="font-medium">
                {new Date(cliente.created_at).toLocaleDateString('pt-BR')}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span>Última atualização:</span>
              <span className="font-medium">
                {new Date(cliente.updated_at).toLocaleDateString('pt-BR')}
              </span>
            </div>

            {cliente.codigo_sap && (
              <div className="flex items-center justify-between">
                <span>Código SAP:</span>
                <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                  {cliente.codigo_sap}
                </code>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}