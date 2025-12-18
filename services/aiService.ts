
import { GoogleGenAI, Type } from "@google/genai";
import { Vendor } from "../types";

// Safely access API Key, handling environments where process might be undefined
const getApiKey = () => {
  try {
    // @ts-ignore
    if (typeof process !== 'undefined' && process.env) {
      // @ts-ignore
      return process.env.API_KEY;
    }
  } catch (e) {
    // Ignore error
  }
  return '';
};

const apiKey = getApiKey();
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export interface AIAnalysisResult {
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  category: 'Plumbing' | 'Electrical' | 'HVAC' | 'Appliance' | 'General' | 'Structural';
  suggestedAction: string;
  estimatedCost: string;
  summary: string;
}

export interface AIDraftResult {
  subject: string;
  content: string;
}

export interface AIPortfolioInsight {
  healthScore: number;
  summary: string;
  risk: string;
  opportunity: string;
}

export interface AIReceiptResult {
  merchant: string;
  amount: number;
  date: string;
  category: string;
  description: string;
}

export interface AIVendorRecommendation {
  vendorId: string;
  score: number; // 0-100
  reason: string;
}

export interface AIInspectionResult {
  condition: 'Good' | 'Fair' | 'Damaged';
  issues: string;
}

export interface AIRentEstimate {
  minRent: number;
  maxRent: number;
  optimalRent: number;
  confidence: number;
  reasoning: string;
}

export interface AIDocumentAnalysis {
  type: string;
  summary: string;
  keyDates: string[]; // e.g., "Expires: 2024-12-31"
  entities: string[]; // e.g., "Tenant: John Doe"
  status: 'Valid' | 'Expired' | 'Action Required';
}

// Helper for Mock Heuristics
const mockAnalyzeText = (text: string): AIAnalysisResult => {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('leak') || lowerText.includes('water') || lowerText.includes('drip') || lowerText.includes('flood') || lowerText.includes('pipe')) {
    return {
      priority: lowerText.includes('flood') ? 'Emergency' : 'High',
      category: 'Plumbing',
      suggestedAction: 'Shut off main water valve if necessary. Dispatch plumber for leak detection.',
      estimatedCost: '$250 - $600',
      summary: 'Water Leak Detected'
    };
  }
  
  if (lowerText.includes('spark') || lowerText.includes('smoke') || lowerText.includes('short') || lowerText.includes('light') || lowerText.includes('power')) {
    return {
      priority: lowerText.includes('spark') || lowerText.includes('smoke') ? 'Emergency' : 'Medium',
      category: 'Electrical',
      suggestedAction: 'Inspect circuit breaker and wiring. Dispatch electrician.',
      estimatedCost: '$150 - $400',
      summary: 'Electrical Issue'
    };
  }

  if (lowerText.includes('hot') || lowerText.includes('cold') || lowerText.includes('ac') || lowerText.includes('heat') || lowerText.includes('air')) {
    return {
      priority: 'Medium',
      category: 'HVAC',
      suggestedAction: 'Check thermostat settings and filter. Schedule HVAC technician.',
      estimatedCost: '$200 - $800',
      summary: 'HVAC Malfunction'
    };
  }

  if (lowerText.includes('fridge') || lowerText.includes('stove') || lowerText.includes('oven') || lowerText.includes('washer')) {
    return {
      priority: 'Low',
      category: 'Appliance',
      suggestedAction: 'Check warranty status. Schedule repair or replacement.',
      estimatedCost: '$100 - $500',
      summary: 'Appliance Repair'
    };
  }

  if (lowerText.includes('lock') || lowerText.includes('door') || lowerText.includes('window') || lowerText.includes('wall') || lowerText.includes('floor')) {
    return {
      priority: 'Medium',
      category: 'Structural',
      suggestedAction: 'Inspect for structural damage or security risk. Dispatch handyman.',
      estimatedCost: '$150 - $1000',
      summary: 'Structural/Entry Issue'
    };
  }

  return {
    priority: 'Low',
    category: 'General',
    suggestedAction: 'Review details manually. Categorize based on visual inspection.',
    estimatedCost: '$100 - $300',
    summary: 'General Maintenance'
  };
};

export const analyzeTicketWithAI = async (description: string, imageBase64?: string): Promise<AIAnalysisResult | null> => {
  // 1. Try Real AI
  if (ai) {
    try {
      let contents: any = [];
      // Add Image Part if exists
      if (imageBase64) {
        const base64Data = imageBase64.split(',')[1] || imageBase64;
        contents.push({
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Data
          }
        });
        contents.push({
          text: `Analyze this image of a property maintenance issue. 
                 Describe what you see, classify the problem, determine the priority (Low, Medium, High, Emergency), 
                 and estimate repair costs.`
        });
      } else {
        contents.push({
           text: `Analyze this property maintenance request from a tenant: "${description}". 
                  Classify it and provide estimated costs and actions.`
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents.length > 1 ? { parts: contents } : contents[0].text,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              priority: { type: Type.STRING, enum: ['Low', 'Medium', 'High', 'Emergency'] },
              category: { type: Type.STRING, enum: ['Plumbing', 'Electrical', 'HVAC', 'Appliance', 'General', 'Structural'] },
              suggestedAction: { type: Type.STRING },
              estimatedCost: { type: Type.STRING },
              summary: { type: Type.STRING, description: "A concise 3-5 word title for the issue" }
            },
            required: ['priority', 'category', 'suggestedAction', 'estimatedCost', 'summary']
          }
        }
      });

      if (response.text) {
        return JSON.parse(response.text) as AIAnalysisResult;
      }
    } catch (error) {
      console.warn("AI Analysis failed, falling back to mock heuristics", error);
    }
  }

  // 2. Fallback to Smart Mock Heuristics
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAnalyzeText(description));
    }, 1500);
  });
};

export const generateDraftWithAI = async (topic: string, audience: string, tone: string = 'Professional'): Promise<AIDraftResult | null> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          subject: `Notice: ${topic}`,
          content: `Dear ${audience},\n\nWe are writing to inform you about ${topic}. We appreciate your cooperation and understanding.\n\nSincerely,\nProperty Management`
        });
      }, 1000);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Draft a property management announcement.
        Topic: ${topic}
        Audience: ${audience}
        Tone: ${tone}
        
        Generate a clear email subject and a professional, concise body text.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING, description: "The email subject line" },
            content: { type: Type.STRING, description: "The body of the announcement" }
          },
          required: ['subject', 'content']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIDraftResult;
    }
    return null;
  } catch (error) {
    console.error("Error generating draft:", error);
    return null;
  }
};

export const generatePortfolioInsights = async (metrics: any): Promise<AIPortfolioInsight | null> => {
  if (!ai) {
    // Semi-smart mock based on metrics
    return new Promise((resolve) => {
      const health = metrics.occupancyRate > 90 ? 92 : 75;
      setTimeout(() => {
        resolve({
          healthScore: health,
          summary: `Portfolio is ${health > 85 ? 'performing well' : 'stable'} with ${metrics.occupancyRate}% occupancy. Maintenance load is ${metrics.openTickets > 5 ? 'high' : 'manageable'}.`,
          risk: metrics.urgentTickets > 0 ? "Urgent maintenance tickets require immediate attention to prevent asset depreciation." : "Review upcoming lease expirations to maintain occupancy levels.",
          opportunity: "Consider market analysis to optimize rental rates for upcoming renewals."
        });
      }, 1500);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Act as a senior real estate analyst. Analyze the following portfolio metrics and provide a strategic summary.
        
        Metrics:
        ${JSON.stringify(metrics)}
        
        Provide a health score (0-100), a summary, one key risk, and one key opportunity.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            healthScore: { type: Type.INTEGER, description: "Overall portfolio health from 0 to 100" },
            summary: { type: Type.STRING, description: "2-sentence executive summary" },
            risk: { type: Type.STRING, description: "One specific risk factor to watch" },
            opportunity: { type: Type.STRING, description: "One specific opportunity for growth" }
          },
          required: ['healthScore', 'summary', 'risk', 'opportunity']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIPortfolioInsight;
    }
    return null;
  } catch (error) {
    console.error("Error generating insights:", error);
    return null;
  }
};

export const generateLeaseAgreement = async (tenant: string, property: string, unit: string, rent: number): Promise<string> => {
  if (!ai) {
    return `LEASE AGREEMENT (DRAFT)
    
This Lease Agreement is made between PropStream Management (Landlord) and ${tenant} (Tenant) for Unit ${unit} at ${property}.
    
1. RENT: Tenant agrees to pay $${rent.toLocaleString()} per month.
2. TERM: 12 Months commencing on the 1st of next month.
3. SECURITY DEPOSIT: $${rent.toLocaleString()}.
4. UTILITIES: Tenant is responsible for electricity and internet. Water/Trash included.
5. MAINTENANCE: Tenant agrees to report all damages immediately via the resident portal.

(Signed electronically via PropStream)`;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Draft a standard residential lease agreement.
        Landlord: PropStream Management
        Tenant: ${tenant}
        Property: ${property}, Unit ${unit}
        Rent: $${rent} / month
        Term: 12 Months
        
        Include standard clauses for security deposit, utilities, and maintenance. Output in Markdown format. Keep it professional and legally sound but concise.`,
    });

    return response.text || "Error generating lease.";
  } catch (error) {
    console.error("Error generating lease:", error);
    return "Error generating lease.";
  }
};

export const parseReceiptWithAI = async (imageBase64: string): Promise<AIReceiptResult | null> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          merchant: 'Home Depot (Mock)',
          amount: 145.50,
          date: new Date().toISOString().split('T')[0],
          category: 'Maintenance',
          description: 'Supplies for unit repair detected from image'
        });
      }, 1500);
    });
  }

  try {
    const base64Data = imageBase64.split(',')[1] || imageBase64;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Data
          }
        },
        { text: "Extract receipt details: merchant name, total amount, date (YYYY-MM-DD), likely category (Maintenance, Utilities, Insurance, Other), and a brief description." }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            merchant: { type: Type.STRING },
            amount: { type: Type.NUMBER },
            date: { type: Type.STRING },
            category: { type: Type.STRING, enum: ['Maintenance', 'Utilities', 'Insurance', 'Management Fee', 'Capital Expenditure', 'Other'] },
            description: { type: Type.STRING }
          },
          required: ['merchant', 'amount', 'date', 'category', 'description']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIReceiptResult;
    }
    return null;
  } catch (error) {
    console.error("Error parsing receipt:", error);
    return null;
  }
};

export const recommendVendors = async (ticketTitle: string, ticketDescription: string, vendors: Vendor[]): Promise<AIVendorRecommendation[]> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const text = (ticketTitle + " " + ticketDescription).toLowerCase();
        const recs = vendors.map(v => {
          let score = v.rating * 10 + 40; // Base score
          // Boost if specialty matches keywords
          if (text.includes(v.specialty.toLowerCase())) score += 40;
          if (text.includes('plumb') && v.specialty === 'Plumbing') score += 20;
          if (text.includes('electric') && v.specialty === 'Electrical') score += 20;
          
          return {
            vendorId: v.id,
            score: Math.min(99, score),
            reason: text.includes(v.specialty.toLowerCase()) ? `Great match for ${v.specialty} issues` : 'Available for general work'
          };
        }).sort((a,b) => b.score - a.score);
        resolve(recs);
      }, 1000);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Analyze this maintenance ticket and the list of available vendors.
        Ticket: "${ticketTitle} - ${ticketDescription}"
        Vendors: ${JSON.stringify(vendors.map(v => ({ id: v.id, name: v.companyName, specialty: v.specialty, rating: v.rating })))}
        
        Rank the vendors by suitability for this job. Return a JSON array of recommendations.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              vendorId: { type: Type.STRING },
              score: { type: Type.NUMBER, description: "Match score 0-100" },
              reason: { type: Type.STRING, description: "Why this vendor is a good fit" }
            },
            required: ['vendorId', 'score', 'reason']
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIVendorRecommendation[];
    }
    return [];
  } catch (error) {
    console.error("Error recommending vendors:", error);
    return [];
  }
};

export const analyzeInspectionImage = async (imageBase64: string): Promise<AIInspectionResult | null> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          condition: 'Fair',
          issues: 'Simulated Analysis: Detected minor wear and tear.'
        });
      }, 1500);
    });
  }

  try {
    const base64Data = imageBase64.split(',')[1] || imageBase64;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Data
          }
        },
        { text: "Analyze this image from a property inspection. Classify the condition (Good, Fair, Damaged) and list any visible issues in a short sentence." }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            condition: { type: Type.STRING, enum: ['Good', 'Fair', 'Damaged'] },
            issues: { type: Type.STRING, description: "Description of defects found, or 'No visible issues' if Good." }
          },
          required: ['condition', 'issues']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIInspectionResult;
    }
    return null;
  } catch (error) {
    console.error("Error analyzing inspection photo:", error);
    return null;
  }
};

export const estimateRent = async (specs: string, marketContext: string): Promise<AIRentEstimate | null> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          minRent: 2300,
          maxRent: 2800,
          optimalRent: 2550,
          confidence: 0.85,
          reasoning: "Based on local comparable units with similar bed/bath counts."
        });
      }, 1500);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Estimate the market rent for a property unit.
        Specs: ${specs}
        Market Context (Comps): ${marketContext}
        
        Provide a min/max range, an optimal listing price, a confidence score (0-1), and a reasoning string.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            minRent: { type: Type.NUMBER },
            maxRent: { type: Type.NUMBER },
            optimalRent: { type: Type.NUMBER },
            confidence: { type: Type.NUMBER },
            reasoning: { type: Type.STRING }
          },
          required: ['minRent', 'maxRent', 'optimalRent', 'confidence', 'reasoning']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIRentEstimate;
    }
    return null;
  } catch (error) {
    console.error("Error estimating rent:", error);
    return null;
  }
};

export const generateSmartReplies = async (message: string, role: string): Promise<string[]> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (message.includes('rent')) return resolve(["I can check the ledger.", "Is there a specific month?", "Please pay via the portal."]);
        if (message.includes('repair') || message.includes('fix')) return resolve(["I'll schedule a vendor.", "Can you send a photo?", "When are you available?"]);
        resolve(["I'll look into it.", "Can you provide more details?", "Confirmed."]);
      }, 800);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 3 short, professional responses for a property manager/tenant to the following message.
        Message: "${message}"
        User Role: ${role}
        
        Output only the 3 responses as a JSON array of strings.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as string[];
    }
    return ["Okay.", "Thanks.", "Will do."];
  } catch (error) {
    console.error("Error generating smart replies:", error);
    return ["Okay.", "Thanks.", "Will do."];
  }
};

export const analyzeDocument = async (fileName: string, fileType: string): Promise<AIDocumentAnalysis | null> => {
  if (!ai) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          type: fileName.includes('Lease') ? "Lease Agreement" : "Contract",
          summary: `Standard document for ${fileName}. Validated signatures detected.`,
          keyDates: ["Start: " + new Date().toLocaleDateString(), "End: " + new Date(new Date().setFullYear(new Date().getFullYear()+1)).toLocaleDateString()],
          entities: ["PropStream Management", "Tenant"],
          status: 'Valid'
        });
      }, 2000);
    });
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Simulate an analysis of a property management document named "${fileName}" of type "${fileType}".
        Extract a summary, key dates (expirations, starts), entities involved, and document status (Valid/Expired).
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: { type: Type.STRING },
            summary: { type: Type.STRING },
            keyDates: { type: Type.ARRAY, items: { type: Type.STRING } },
            entities: { type: Type.ARRAY, items: { type: Type.STRING } },
            status: { type: Type.STRING, enum: ['Valid', 'Expired', 'Action Required'] }
          },
          required: ['type', 'summary', 'keyDates', 'entities', 'status']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIDocumentAnalysis;
    }
    return null;
  } catch (error) {
    console.error("Error analyzing document:", error);
    return null;
  }
};

export const askPropBot = async (query: string, context: string): Promise<string> => {
  if (!ai) {
    // Smart Mock Responses
    if (query.toLowerCase().includes('notice') || query.toLowerCase().includes('draft')) {
      return `Here is a draft for you:\n\nSubject: Important Notice\n\nDear Residents,\n\n${query.replace('Draft', '').replace('notice', '').trim() || 'Please be advised of upcoming maintenance.'}\n\nThank you,\nManagement`;
    }
    if (query.toLowerCase().includes('revenue') || query.toLowerCase().includes('money')) {
      return "Based on your current data, the total revenue year-to-date is performing 12% above projections. The main contributor is high occupancy in Sunset Heights.";
    }
    return "I'm currently in demo mode. I can help you navigate the app, but live generative responses require an API key. Try asking about 'revenue' or to 'draft a notice'.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        You are PropBot, an advanced AI assistant for a Property Management platform called PropStream.
        
        Current App Context:
        ${context}

        User Query: ${query}

        Instructions:
        - Be helpful, professional, and concise.
        - If asked to draft emails or notices, provide a professional template.
        - If asked about data, use the provided context to answer.
        - Keep responses under 150 words unless writing a document.
      `,
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("PropBot Error:", error);
    return "I encountered an error processing your request. Please try again.";
  }
};
