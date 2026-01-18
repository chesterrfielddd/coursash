export interface IResponse {
  budget: number,
  count: number
  recommendations: IRecommendation[]
}

interface IRecommendation {
  title: string,
  src: string,
  cost: number
}