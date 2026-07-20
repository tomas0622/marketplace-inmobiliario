import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class SearchService {
  private genAI: GoogleGenerativeAI;
  private modelName: string;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    this.modelName = this.configService.get<string>('GEMINI_MODEL') || 'gemini-3.1-flash-lite';

    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
    }
  }

  async conversationalSearch(query: string) {
    if (!this.genAI) {
      // Fallback
      return this.getMockData();
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: this.modelName });
      const prompt = `Eres un asistente de búsqueda inmobiliaria en Colombia. El usuario te describe qué tipo de propiedad busca. Extrae los filtros en formato JSON: { type: string|null, transaction: "venta"|"arriendo"|null, minPrice: number|null, maxPrice: number|null, bedrooms: number|null, city: string|null }. También genera un mensaje amigable en español confirmando lo que entendiste. Responde SOLO con JSON válido con las keys: filters y message.\n\nUsuario: ${query}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();

      // Clean up markdown block if present
      text = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      const parsed = JSON.parse(text);

      return {
        filters: parsed.filters,
        message: parsed.message,
        properties: [],
      };
    } catch (error) {
      console.error('Error in Gemini conversational search:', error);
      throw new InternalServerErrorException('Error al procesar la búsqueda con IA');
    }
  }

  private getMockData() {
    return {
      filters: {
        type: null,
        transaction: null,
        minPrice: null,
        maxPrice: null,
        bedrooms: null,
        city: null,
      },
      message:
        'Lo siento, tuve un problema procesando tu búsqueda, pero aquí tienes algunos resultados generales.',
      properties: [],
    };
  }
}
