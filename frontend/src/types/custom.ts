export type CategoryId = 'keycaps' | 'switches' | 'plate' | 'foam' | 'caseFoam' | 'case'

export type Tier = 'budget' | 'mid' | 'premium'

export interface CustomOption {
  id: string
  name: string
  description: string
  price: number
  tier: Tier
}

export interface CustomCategory {
  id: CategoryId
  title: string
  pickLabel: string
  image: string
  options: CustomOption[]
}