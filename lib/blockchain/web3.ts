'use client'

import { ethers } from 'ethers'
import { supabase } from '@/lib/supabase/client'

export interface BlockchainTransaction {
  hash: string
  from: string
  to: string
  value: string
  gasUsed: number
  status: 'pending' | 'confirmed' | 'failed'
}

export interface ProductNFT {
  tokenId: string
  contractAddress: string
  owner: string
  metadata: {
    name: string
    description: string
    image: string
    attributes: Array<{
      trait_type: string
      value: string
    }>
  }
}

class Web3Service {
  private provider: ethers.providers.Web3Provider | null = null
  private signer: ethers.Signer | null = null
  private isConnected = false

  // Conectar carteira
  async connectWallet(): Promise<boolean> {
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        this.provider = new ethers.providers.Web3Provider((window as any).ethereum)
        
        // Solicitar acesso à carteira
        await (window as any).ethereum.request({ method: 'eth_requestAccounts' })
        
        this.signer = this.provider.getSigner()
        this.isConnected = true
        
        return true
      } else {
        console.error('MetaMask não encontrado')
        return false
      }
    } catch (error) {
      console.error('Erro ao conectar carteira:', error)
      return false
    }
  }

  // Obter endereço da carteira
  async getWalletAddress(): Promise<string | null> {
    try {
      if (this.signer) {
        return await this.signer.getAddress()
      }
      return null
    } catch (error) {
      console.error('Erro ao obter endereço:', error)
      return null
    }
  }

  // Criar NFT de produto para autenticidade
  async createProductNFT(
    produtoId: string,
    metadata: {
      name: string
      description: string
      image: string
      attributes: Array<{ trait_type: string; value: string }>
    }
  ): Promise<ProductNFT | null> {
    try {
      if (!this.isConnected || !this.signer) {
        throw new Error('Carteira não conectada')
      }

      // Simular criação de NFT (em produção, usar contrato real)
      const tokenId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const contractAddress = '0x1234567890123456789012345678901234567890' // Placeholder
      const owner = await this.getWalletAddress()

      if (!owner) throw new Error('Não foi possível obter endereço da carteira')

      // Salvar NFT no banco
      await supabase
        .from('nfts_produtos')
        .insert({
          produto_id: produtoId,
          token_id: tokenId,
          contrato_endereco: contractAddress,
          metadata_uri: `https://api.ferramentaskennedy.com/nft/${tokenId}`,
          proprietario_atual: owner,
          historico_proprietarios: [owner],
          certificado_autenticidade: {
            created_at: new Date().toISOString(),
            verified: true,
            metadata
          }
        })

      return {
        tokenId,
        contractAddress,
        owner,
        metadata
      }
    } catch (error) {
      console.error('Erro ao criar NFT:', error)
      return null
    }
  }

  // Verificar autenticidade de produto via blockchain
  async verifyProductAuthenticity(produtoId: string): Promise<{
    isAuthentic: boolean
    nft?: ProductNFT
    verificationData?: any
  }> {
    try {
      // Buscar NFT do produto
      const { data: nft, error } = await supabase
        .from('nfts_produtos')
        .select('*')
        .eq('produto_id', produtoId)
        .single()

      if (error || !nft) {
        return { isAuthentic: false }
      }

      // Verificar na blockchain (simulado)
      const isValid = await this.verifyNFTOnChain(nft.token_id, nft.contrato_endereco)

      return {
        isAuthentic: isValid,
        nft: {
          tokenId: nft.token_id,
          contractAddress: nft.contrato_endereco,
          owner: nft.proprietario_atual,
          metadata: nft.certificado_autenticidade
        },
        verificationData: {
          verified_at: new Date().toISOString(),
          blockchain_confirmed: isValid
        }
      }
    } catch (error) {
      console.error('Erro ao verificar autenticidade:', error)
      return { isAuthentic: false }
    }
  }

  // Registrar transação de rastreabilidade
  async recordTraceabilityTransaction(
    pedidoId: string,
    tipo: 'origem' | 'transporte' | 'entrega',
    dados: any
  ): Promise<string | null> {
    try {
      if (!this.isConnected || !this.signer) {
        throw new Error('Carteira não conectada')
      }

      // Simular transação na blockchain
      const transactionHash = `0x${Math.random().toString(16).substr(2, 64)}`
      const fromAddress = await this.getWalletAddress()
      const toAddress = '0x0000000000000000000000000000000000000000' // Contract address

      // Salvar transação no banco
      await supabase
        .from('blockchain_transacoes')
        .insert({
          pedido_id: pedidoId,
          tipo_transacao: 'rastreabilidade',
          hash_transacao: transactionHash,
          endereco_origem: fromAddress,
          endereco_destino: toAddress,
          status: 'confirmada',
          confirmacoes: 12,
          dados_transacao: {
            tipo,
            dados,
            timestamp: new Date().toISOString()
          }
        })

      return transactionHash
    } catch (error) {
      console.error('Erro ao registrar transação:', error)
      return null
    }
  }

  // Obter histórico de rastreabilidade
  async getTraceabilityHistory(pedidoId: string): Promise<any[]> {
    try {
      const { data, error } = await supabase
        .from('blockchain_transacoes')
        .select('*')
        .eq('pedido_id', pedidoId)
        .eq('tipo_transacao', 'rastreabilidade')
        .order('created_at', { ascending: true })

      if (error) throw error

      return data || []
    } catch (error) {
      console.error('Erro ao buscar histórico:', error)
      return []
    }
  }

  // Processar pagamento via blockchain (simulado)
  async processBlockchainPayment(
    valor: number,
    destinatario: string,
    pedidoId: string
  ): Promise<BlockchainTransaction | null> {
    try {
      if (!this.isConnected || !this.signer) {
        throw new Error('Carteira não conectada')
      }

      // Simular transação de pagamento
      const transaction = {
        hash: `0x${Math.random().toString(16).substr(2, 64)}`,
        from: await this.getWalletAddress() || '',
        to: destinatario,
        value: ethers.utils.parseEther(valor.toString()).toString(),
        gasUsed: 21000,
        status: 'pending' as const
      }

      // Salvar transação
      await supabase
        .from('blockchain_transacoes')
        .insert({
          pedido_id: pedidoId,
          tipo_transacao: 'pagamento',
          hash_transacao: transaction.hash,
          endereco_origem: transaction.from,
          endereco_destino: transaction.to,
          valor_wei: transaction.value,
          gas_usado: transaction.gasUsed,
          status: transaction.status,
          dados_transacao: {
            valor_brl: valor,
            timestamp: new Date().toISOString()
          }
        })

      // Simular confirmação após delay
      setTimeout(async () => {
        await supabase
          .from('blockchain_transacoes')
          .update({ 
            status: 'confirmada',
            confirmacoes: 12
          })
          .eq('hash_transacao', transaction.hash)
      }, 5000)

      return transaction
    } catch (error) {
      console.error('Erro ao processar pagamento:', error)
      return null
    }
  }

  // Verificar NFT na blockchain (simulado)
  private async verifyNFTOnChain(tokenId: string, contractAddress: string): Promise<boolean> {
    try {
      // Simular verificação na blockchain
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Em produção, fazer chamada real para o contrato
      return Math.random() > 0.1 // 90% de chance de ser válido
    } catch (error) {
      console.error('Erro ao verificar NFT:', error)
      return false
    }
  }

  // Obter saldo da carteira
  async getWalletBalance(): Promise<string | null> {
    try {
      if (!this.provider || !this.signer) return null

      const address = await this.signer.getAddress()
      const balance = await this.provider.getBalance(address)
      
      return ethers.utils.formatEther(balance)
    } catch (error) {
      console.error('Erro ao obter saldo:', error)
      return null
    }
  }

  // Verificar se está conectado
  isWalletConnected(): boolean {
    return this.isConnected
  }

  // Desconectar carteira
  disconnect(): void {
    this.provider = null
    this.signer = null
    this.isConnected = false
  }
}

export const web3Service = new Web3Service()