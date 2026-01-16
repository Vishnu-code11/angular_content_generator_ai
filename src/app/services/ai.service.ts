import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { environment } from '../../environments/environment';

export interface ProductCard {
  title: string;
  description: string;
  tags: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(private http: HttpClient) {
    const apiKey = environment.geminiApiKey;
    if (!apiKey) {
      throw new Error('Gemini API key is not defined in environment');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  generateProductCard(productName: string, category: string): Observable<ProductCard> {
    const prompt = `Generate a product card for a product with the following details:
Product Name: ${productName}
Category: ${category}

Please provide:
1. A compelling title for the product card
2. A detailed description (2-3 sentences)
3. 5 relevant tags

Format the response as JSON with keys: title, description, tags (array of strings).`;

    return from(this.generateCardWithAI(prompt, productName, category));
  }
 
  private async generateCardWithAI(prompt: string, productName: string, category: string): Promise<ProductCard> {
  try {
    const result = await this.model.generateContent(prompt);
    const response = await result.response;

    // Get the raw AI text
    let text = response.candidates[0].content.parts[0].text;

    // Remove ```json ... ``` if present
    text = text.replace(/```json\s*([\s\S]*?)\s*```/g, '$1').trim();
    text = text.replace(/```\s*([\s\S]*?)\s*```/g, '$1').trim();

    // Parse JSON
    const parsed = JSON.parse(text);

    // Validate structure
    if (!parsed.title || !parsed.description || !Array.isArray(parsed.tags)) {
      throw new Error('Invalid response structure');
    }

    return {
      title: parsed.title,
      description: parsed.description,
      tags: parsed.tags
    };
  } catch (error) {
    console.error('Error generating card with AI:', error);

    // fallback
    return {
      title: `${productName} - ${category}`,
      description: `This is a ${category} product named ${productName}.`,
      tags: [productName.toLowerCase(), category.toLowerCase(), 'product']
    };
  }
}



  private extractTextFromHtml(html: string): string {
    // Basic HTML text extraction - remove scripts, styles, and HTML tags
    let text = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
    text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
    text = text.replace(/<[^>]+>/g, ' ');
    text = text.replace(/\s+/g, ' ').trim();
    return text;
  }

  private async generateSummaryWithAI(prompt: string): Promise<string> {
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;

      let text = response.candidates[0].content.parts[0].text;
      text = text.replace(/```[\s\S]*?```/, '').trim(); // remove code blocks if any
      return text;
    } catch (error) {
      console.error('Error summarizing text with AI:', error);
      return 'Failed to generate summary.';
    }
  }

}