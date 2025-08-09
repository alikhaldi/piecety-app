"use client";

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { suggestCompatibleParts, type SuggestCompatiblePartsOutput } from '@/ai/flows/suggest-compatible-parts';

interface AiSuggestionProps {
  partName: string;
  carMake: string;
  carModel: string;
  carYear: string;
}

export default function AiSuggestion({ partName, carMake, carModel, carYear }: AiSuggestionProps) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestCompatiblePartsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGetSuggestions = async () => {
    setLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      const result = await suggestCompatibleParts({
        searchQuery: partName,
        carMake,
        carModel,
        carYear,
      });
      setSuggestions(result);
    } catch (e) {
      console.error(e);
      setError("Une erreur est survenue lors de la recherche de suggestions. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-8 shadow-lg bg-gradient-to-br from-primary/5 to-highlight/5 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            <div>
                <CardTitle className="font-headline text-2xl">Suggestions de l'IA</CardTitle>
                <CardDescription>
                Vous n'êtes pas sûr que cette pièce soit la bonne ? Laissez notre IA vous aider.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        {!suggestions && (
          <div className="flex flex-col items-center text-center">
            <p className="mb-4 text-muted-foreground">Cliquez sur le bouton ci-dessous pour trouver des pièces alternatives ou compatibles pour votre {carMake} {carModel} {carYear}.</p>
            <Button onClick={handleGetSuggestions} disabled={loading} variant="outline" className="bg-background">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Obtenir des suggestions
            </Button>
          </div>
        )}
        
        {loading && (
          <div className="space-y-4 mt-4">
             {[...Array(2)].map((_, i) => (
                <div key={i} className="p-4 border rounded-lg bg-background/50 animate-pulse">
                    <div className="h-5 w-3/4 bg-muted rounded"></div>
                    <div className="h-4 w-full bg-muted rounded mt-2"></div>
                </div>
            ))}
          </div>
        )}

        {error && <p className="text-destructive mt-4">{error}</p>}
        
        {suggestions && suggestions.suggestedParts.length > 0 && (
          <div className="mt-4 space-y-4">
            <h4 className="font-semibold font-headline">Pièces compatibles suggérées :</h4>
            <ul className="list-disc list-inside space-y-3 pl-2">
              {suggestions.suggestedParts.map((part, index) => (
                <li key={index}>
                  <strong className="text-primary">{part.partName}</strong>
                  <p className="text-sm text-muted-foreground pl-4">{part.compatibilityNotes}</p>
                </li>
              ))}
            </ul>
             <Button onClick={handleGetSuggestions} disabled={loading} size="sm" variant="ghost">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Générer à nouveau
            </Button>
          </div>
        )}
         {suggestions && suggestions.suggestedParts.length === 0 && (
          <p className="mt-4 text-muted-foreground">L'IA n'a trouvé aucune alternative directe. La pièce actuelle semble être le meilleur choix.</p>
        )}
      </CardContent>
    </Card>
  );
}
