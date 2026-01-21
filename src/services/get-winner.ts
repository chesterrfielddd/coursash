import type { IPoints } from "../models/points";
import type { IResponse } from "../models/response";

export async function getWinner(points: IPoints, budget: number): Promise<IResponse | null> {
  try {
    const response = await fetch('http://localhost:3001/api/recommend', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        scores: {
          "a_line": points.a_line,
          "ball_grown": points.ball_grown,
          "mermaid": points.mermaid,
          "sheath": points.sheath,
          "slit": points.slit,
          "asymmetric": points.asymmetric,
          "corset": points.corset,
          "short": points.short,
          "long_sleeve": points.long_sleeve,
        },
        budget: budget
      }),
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