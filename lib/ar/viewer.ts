'use client'

import * as THREE from 'three'
import { supabase } from '@/lib/supabase/client'

export interface ARModel {
  id: string
  produto_id: string
  url_modelo: string
  formato: string
  animacoes: string[]
  texturas_urls: string[]
}

export interface ARSession {
  id: string
  produto_id: string
  modelo_3d_id: string
  duracao_segundos: number
  interacoes: Record<string, any>
  screenshots_urls: string[]
}

class ARViewer {
  private scene: THREE.Scene | null = null
  private camera: THREE.PerspectiveCamera | null = null
  private renderer: THREE.WebGLRenderer | null = null
  private model: THREE.Object3D | null = null
  private isARSupported = false
  private sessionStartTime: number = 0
  private interactions: Record<string, any> = {}

  constructor() {
    this.checkARSupport()
  }

  // Verificar suporte a AR
  private async checkARSupport(): Promise<void> {
    if (typeof window !== 'undefined') {
      // Verificar WebXR
      if ('xr' in navigator) {
        try {
          const supported = await (navigator as any).xr.isSessionSupported('immersive-ar')
          this.isARSupported = supported
        } catch (error) {
          console.log('WebXR AR não suportado:', error)
        }
      }

      // Fallback para WebGL
      if (!this.isARSupported) {
        const canvas = document.createElement('canvas')
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
        this.isARSupported = !!gl
      }
    }
  }

  // Inicializar visualizador AR
  async initializeAR(container: HTMLElement, produtoId: string): Promise<boolean> {
    try {
      if (!this.isARSupported) {
        throw new Error('AR não suportado neste dispositivo')
      }

      // Buscar modelo 3D do produto
      const modelo = await this.loadProductModel(produtoId)
      if (!modelo) {
        throw new Error('Modelo 3D não encontrado')
      }

      // Configurar Three.js
      await this.setupThreeJS(container)
      
      // Carregar modelo 3D
      await this.loadModel(modelo)
      
      // Iniciar sessão
      this.startSession(produtoId, modelo.id)
      
      return true
    } catch (error) {
      console.error('Erro ao inicializar AR:', error)
      return false
    }
  }

  // Configurar Three.js
  private async setupThreeJS(container: HTMLElement): Promise<void> {
    // Cena
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0xf0f0f0)

    // Câmera
    this.camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    this.camera.position.z = 5

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(container.clientWidth, container.clientHeight)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(this.renderer.domElement)

    // Iluminação
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
    this.scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(10, 10, 5)
    directionalLight.castShadow = true
    this.scene.add(directionalLight)

    // Controles de interação
    this.setupControls(container)

    // Loop de renderização
    this.animate()
  }

  // Configurar controles
  private setupControls(container: HTMLElement): void {
    let isDragging = false
    let previousMousePosition = { x: 0, y: 0 }

    // Mouse/Touch controls
    container.addEventListener('mousedown', (event) => {
      isDragging = true
      previousMousePosition = { x: event.clientX, y: event.clientY }
      this.recordInteraction('mouse_down', { x: event.clientX, y: event.clientY })
    })

    container.addEventListener('mousemove', (event) => {
      if (isDragging && this.model) {
        const deltaMove = {
          x: event.clientX - previousMousePosition.x,
          y: event.clientY - previousMousePosition.y
        }

        this.model.rotation.y += deltaMove.x * 0.01
        this.model.rotation.x += deltaMove.y * 0.01

        previousMousePosition = { x: event.clientX, y: event.clientY }
        this.recordInteraction('rotate', { deltaX: deltaMove.x, deltaY: deltaMove.y })
      }
    })

    container.addEventListener('mouseup', () => {
      isDragging = false
      this.recordInteraction('mouse_up', {})
    })

    // Zoom com scroll
    container.addEventListener('wheel', (event) => {
      if (this.camera) {
        this.camera.position.z += event.deltaY * 0.01
        this.camera.position.z = Math.max(2, Math.min(10, this.camera.position.z))
        this.recordInteraction('zoom', { delta: event.deltaY })
      }
    })

    // Touch controls para mobile
    let touchStartDistance = 0

    container.addEventListener('touchstart', (event) => {
      if (event.touches.length === 1) {
        isDragging = true
        previousMousePosition = { 
          x: event.touches[0].clientX, 
          y: event.touches[0].clientY 
        }
      } else if (event.touches.length === 2) {
        touchStartDistance = this.getTouchDistance(event.touches[0], event.touches[1])
      }
    })

    container.addEventListener('touchmove', (event) => {
      event.preventDefault()
      
      if (event.touches.length === 1 && isDragging && this.model) {
        const deltaMove = {
          x: event.touches[0].clientX - previousMousePosition.x,
          y: event.touches[0].clientY - previousMousePosition.y
        }

        this.model.rotation.y += deltaMove.x * 0.01
        this.model.rotation.x += deltaMove.y * 0.01

        previousMousePosition = { 
          x: event.touches[0].clientX, 
          y: event.touches[0].clientY 
        }
      } else if (event.touches.length === 2 && this.camera) {
        const currentDistance = this.getTouchDistance(event.touches[0], event.touches[1])
        const scale = currentDistance / touchStartDistance
        
        this.camera.position.z /= scale
        this.camera.position.z = Math.max(2, Math.min(10, this.camera.position.z))
        
        touchStartDistance = currentDistance
        this.recordInteraction('pinch_zoom', { scale })
      }
    })

    container.addEventListener('touchend', () => {
      isDragging = false
    })
  }

  // Calcular distância entre dois toques
  private getTouchDistance(touch1: Touch, touch2: Touch): number {
    const dx = touch1.clientX - touch2.clientX
    const dy = touch1.clientY - touch2.clientY
    return Math.sqrt(dx * dx + dy * dy)
  }

  // Carregar modelo do produto
  private async loadProductModel(produtoId: string): Promise<ARModel | null> {
    try {
      const { data, error } = await supabase
        .from('modelos_3d')
        .select('*')
        .eq('produto_id', produtoId)
        .eq('status', 'ativo')
        .single()

      if (error || !data) return null

      return {
        id: data.id,
        produto_id: data.produto_id,
        url_modelo: data.url_modelo,
        formato: data.formato,
        animacoes: data.animacoes || [],
        texturas_urls: data.texturas_urls || []
      }
    } catch (error) {
      console.error('Erro ao carregar modelo:', error)
      return null
    }
  }

  // Carregar modelo 3D
  private async loadModel(modelo: ARModel): Promise<void> {
    return new Promise((resolve, reject) => {
      const loader = new THREE.ObjectLoader()
      
      // Em um ambiente real, usaríamos GLTFLoader para modelos .glb/.gltf
      // Por simplicidade, vamos criar um modelo básico
      this.createBasicModel()
      resolve()
    })
  }

  // Criar modelo básico para demonstração
  private createBasicModel(): void {
    const geometry = new THREE.BoxGeometry(2, 2, 2)
    const material = new THREE.MeshLambertMaterial({ color: 0x00ff00 })
    this.model = new THREE.Mesh(geometry, material)
    this.model.castShadow = true
    
    if (this.scene) {
      this.scene.add(this.model)
    }
  }

  // Loop de animação
  private animate = (): void => {
    requestAnimationFrame(this.animate)
    
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera)
    }
  }

  // Iniciar sessão AR
  private startSession(produtoId: string, modeloId: string): void {
    this.sessionStartTime = Date.now()
    this.interactions = {}
    
    // Registrar início da sessão
    this.recordInteraction('session_start', { produto_id: produtoId, modelo_id: modeloId })
  }

  // Registrar interação
  private recordInteraction(type: string, data: any): void {
    const timestamp = Date.now() - this.sessionStartTime
    
    if (!this.interactions[type]) {
      this.interactions[type] = []
    }
    
    this.interactions[type].push({
      timestamp,
      data
    })
  }

  // Capturar screenshot
  async takeScreenshot(): Promise<string | null> {
    if (!this.renderer) return null

    try {
      const canvas = this.renderer.domElement
      const dataURL = canvas.toDataURL('image/png')
      
      // Salvar screenshot (em produção, fazer upload para storage)
      this.recordInteraction('screenshot', { dataURL })
      
      return dataURL
    } catch (error) {
      console.error('Erro ao capturar screenshot:', error)
      return null
    }
  }

  // Finalizar sessão AR
  async endSession(produtoId: string, modeloId: string, converteuCompra: boolean = false): Promise<void> {
    const duracao = Math.floor((Date.now() - this.sessionStartTime) / 1000)
    
    try {
      await supabase
        .from('sessoes_ar')
        .insert({
          produto_id: produtoId,
          modelo_3d_id: modeloId,
          duracao_segundos: duracao,
          interacoes: this.interactions,
          converteu_compra: converteuCompra,
          dispositivo_info: {
            userAgent: navigator.userAgent,
            screen: {
              width: screen.width,
              height: screen.height
            }
          }
        })
    } catch (error) {
      console.error('Erro ao salvar sessão AR:', error)
    }
  }

  // Limpar recursos
  dispose(): void {
    if (this.renderer) {
      this.renderer.dispose()
    }
    
    if (this.scene) {
      this.scene.clear()
    }
  }

  // Verificar se AR é suportado
  isSupported(): boolean {
    return this.isARSupported
  }

  // Redimensionar viewport
  resize(width: number, height: number): void {
    if (this.camera && this.renderer) {
      this.camera.aspect = width / height
      this.camera.updateProjectionMatrix()
      this.renderer.setSize(width, height)
    }
  }
}

export const arViewer = new ARViewer()