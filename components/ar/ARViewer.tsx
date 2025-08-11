'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Camera, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Download,
  Maximize,
  X,
  Smartphone
} from 'lucide-react'

interface ARViewerProps {
  produtoId: string
  produtoNome: string
  onClose?: () => void
  onConversion?: () => void
}

export function ARViewer({ produtoId, produtoNome, onClose, onConversion }: ARViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [screenshots, setScreenshots] = useState<string[]>([])

  useEffect(() => {
    initializeAR()
  }, [produtoId])

  const initializeAR = async () => {
    if (!containerRef.current) return

    setIsLoading(true)
    setError(null)

    try {
      // Verificar suporte a WebGL
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      
      if (!gl) {
        throw new Error('WebGL não é suportado neste dispositivo')
      }

      // Simular carregamento do modelo 3D
      setTimeout(() => {
        setIsInitialized(true)
        setIsLoading(false)
        
        // Criar visualização 3D básica
        if (containerRef.current) {
          containerRef.current.innerHTML = `
            <div class="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center rounded-lg">
              <div class="text-center">
                <div class="w-32 h-32 bg-white rounded-lg shadow-lg mx-auto mb-4 flex items-center justify-center">
                  <div class="w-16 h-16 bg-orange-500 rounded transform rotate-12 shadow-md"></div>
                </div>
                <p class="text-gray-700 font-medium">${produtoNome}</p>
                <p class="text-sm text-gray-500">Modelo 3D Interativo</p>
              </div>
            </div>
          `
        }
      }, 2000)
    } catch (err) {
      console.error('Erro ao inicializar AR:', err)
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
      setIsLoading(false)
    }
  }

  const handleScreenshot = async () => {
    // Simular captura de screenshot
    const mockScreenshot = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='
    setScreenshots(prev => [...prev, mockScreenshot])
  }

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const handleDownloadScreenshot = (screenshot: string, index: number) => {
    const link = document.createElement('a')
    link.href = screenshot
    link.download = `${produtoNome}-ar-${index + 1}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleBuyProduct = () => {
    if (onConversion) {
      onConversion()
    }
  }

  return (
    <div className={`relative ${isFullscreen ? 'fixed inset-0 z-50 bg-black' : ''}`}>
      <Card className={`${isFullscreen ? 'h-full border-none' : 'max-w-4xl mx-auto'}`}>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Visualização AR - {produtoNome}
          </CardTitle>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleScreenshot}>
              <Camera className="h-4 w-4" />
            </Button>
            
            <Button variant="outline" size="sm" onClick={handleFullscreen}>
              <Maximize className="h-4 w-4" />
            </Button>
            
            {onClose && (
              <Button variant="outline" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Container do Visualizador AR */}
          <div 
            ref={containerRef}
            className={`relative bg-gray-100 ${
              isFullscreen ? 'h-[calc(100vh-120px)]' : 'h-96 md:h-[500px]'
            }`}
          >
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                  <p className="text-gray-600">Carregando modelo 3D...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <div className="text-center">
                  <div className="text-red-500 mb-4">
                    <X className="h-12 w-12 mx-auto" />
                  </div>
                  <p className="text-red-600 font-medium">{error}</p>
                  <Button 
                    onClick={initializeAR}
                    className="mt-4"
                    variant="outline"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Tentar Novamente
                  </Button>
                </div>
              </div>
            )}

            {/* Controles de AR */}
            {isInitialized && !error && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex items-center gap-2 bg-black bg-opacity-50 rounded-lg p-2">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <Button 
                    onClick={handleScreenshot}
                    variant="ghost" 
                    size="sm" 
                    className="text-white hover:bg-white hover:bg-opacity-20"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Instruções e Ações */}
          {isInitialized && !error && (
            <div className="p-6 border-t">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Instruções */}
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Como usar:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Arraste para rotacionar o produto</li>
                    <li>• Use o scroll para aproximar/afastar</li>
                    <li>• Toque em dois pontos para fazer zoom (mobile)</li>
                    <li>• Clique na câmera para capturar imagens</li>
                  </ul>
                </div>

                {/* Ações */}
                <div className="flex flex-col gap-3">
                  <Button onClick={handleBuyProduct} className="w-full">
                    Comprar Este Produto
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    Compartilhar Experiência
                  </Button>
                </div>
              </div>

              {/* Screenshots Capturadas */}
              {screenshots.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-3">Capturas:</h3>
                  <div className="flex gap-2 overflow-x-auto">
                    {screenshots.map((screenshot, index) => (
                      <div key={index} className="relative flex-shrink-0">
                        <img
                          src={screenshot}
                          alt={`Screenshot ${index + 1}`}
                          className="w-20 h-20 object-cover rounded border"
                        />
                        <Button
                          onClick={() => handleDownloadScreenshot(screenshot, index)}
                          variant="ghost"
                          size="sm"
                          className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-50 text-white opacity-0 hover:opacity-100 transition-opacity"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}