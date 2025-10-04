'use client';

import { useState } from 'react';
import { summarizePatientHistory } from '@/ai/flows/summarize-patient-history';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export function SummarizeHistory({ history }: { history: string }) {
  const [medicalHistory, setMedicalHistory] = useState(history);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!medicalHistory.trim()) {
        toast({
            variant: "destructive",
            title: "Input Required",
            description: "Please provide medical history to summarize.",
        });
        return;
    }
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizePatientHistory({ medicalHistory });
      setSummary(result.summary);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to summarize patient history.',
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="medical-history" className="text-sm font-medium">
          Patient Medical History
        </label>
        <Textarea
          id="medical-history"
          value={medicalHistory}
          onChange={(e) => setMedicalHistory(e.target.value)}
          placeholder="Enter patient's medical history..."
          className="mt-1 min-h-[120px]"
        />
      </div>
      <Button onClick={handleSummarize} disabled={isLoading}>
        {isLoading ? 'Summarizing...' : 'Summarize with AI'}
        {!isLoading && <Sparkles className="ml-2 h-4 w-4" />}
      </Button>

      {summary && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              AI Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
