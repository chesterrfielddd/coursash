import type { IResponse } from "../models/response";

export async function getWinner(points: any): Promise<IResponse | null> {
  try {
    const response = await fetch('http://localhost:3001/api/recommend', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(points),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: IResponse = await response.json();
    return data;
    
  } catch (error) {
    console.error('Error fetching recommendation:', error);
    return null; // Возвращаем null вместо void
  }
}