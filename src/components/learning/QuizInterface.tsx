import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { learningService } from '../../services/learningService';

export interface QuizQuestionItem {
  id: string;
  prompt: string;
  type: 'SINGLE_CHOICE' | 'MULTI_SELECT' | 'TRUE_FALSE' | 'CODE_OUTPUT';
  difficulty: string;
  codeSnippet?: string | null;
  options: { id: string; label: string }[];
}

export interface QuizData {
  id: string;
  title: string;
  questions: QuizQuestionItem[];
}

interface GradedResult {
  score: number;
  correctCount: number;
  totalQuestions: number;
  breakdown: {
    questionId: string;
    isCorrect: boolean;
    explanation?: string | null;
    correctOptionIds: string[];
  }[];
}

export function QuizInterface({ quiz }: { quiz: QuizData }) {
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<GradedResult | null>(null);
  const [error, setError] = useState('');

  const toggleOption = (q: QuizQuestionItem, optId: string) => {
    if (result) return;
    setSelected((prev) => {
      const current = prev[q.id] || [];
      if (q.type === 'MULTI_SELECT') {
        return {
          ...prev,
          [q.id]: current.includes(optId) ? current.filter((x) => x !== optId) : [...current, optId],
        };
      }
      return { ...prev, [q.id]: [optId] };
    });
  };

  const handleSubmit = async () => {
    setError('');
    const answers = quiz.questions.map((q) => ({
      questionId: q.id,
      optionIds: selected[q.id] || [],
    }));
    if (answers.some((a) => a.optionIds.length === 0)) {
      setError('Please answer all questions before submitting.');
      return;
    }
    setSubmitting(true);
    try {
      const graded = await learningService.submitQuizAttempt(quiz.id, answers);
      setResult(graded);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Quiz submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="p-5 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold">{quiz.title}</h3>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
            Server-graded assessment · {quiz.questions.length} questions
          </p>
        </div>
        {result && (
          <Badge variant={result.score >= 70 ? 'easy' : 'medium'}>
            Score: {result.score}% ({result.correctCount}/{result.totalQuestions})
          </Badge>
        )}
      </div>

      {error && <p className="text-xs text-rose-500">{error}</p>}

      <div className="space-y-4">
        {quiz.questions.map((q, idx) => {
          const chosen = selected[q.id] || [];
          const qResult = result?.breakdown.find((b) => b.questionId === q.id);

          return (
            <div key={q.id} className="p-4 rounded-xl border border-[#E5E5E5] dark:border-[#262626] space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">
                  {idx + 1}. {q.prompt}
                </span>
                <Badge variant="outline">{q.type.replace('_', ' ')}</Badge>
              </div>
              {q.codeSnippet && (
                <pre className="p-2.5 rounded-lg bg-[#FAFAFA] dark:bg-[#0A0A0A] font-mono text-xs overflow-x-auto">
                  {q.codeSnippet}
                </pre>
              )}

              <div className="space-y-1.5">
                {q.options.map((opt) => {
                  const isChosen = chosen.includes(opt.id);
                  const isCorrectOpt = qResult?.correctOptionIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleOption(q, opt.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-colors ${
                        qResult
                          ? isCorrectOpt
                            ? 'border-emerald-500/50 bg-emerald-500/10'
                            : isChosen
                            ? 'border-rose-500/50 bg-rose-500/10'
                            : 'border-[#E5E5E5] dark:border-[#262626]'
                          : isChosen
                          ? 'border-[#3B82F6] bg-[#3B82F6]/10 text-[#3B82F6]'
                          : 'border-[#E5E5E5] dark:border-[#262626] hover:bg-[#F5F5F5] dark:hover:bg-[#1A1A1A]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {qResult && isCorrectOpt && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                      {qResult && !isCorrectOpt && isChosen && <XCircle className="w-3.5 h-3.5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>

              {qResult?.explanation && (
                <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  <strong>Explanation:</strong> {qResult.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        {!result ? (
          <Button onClick={handleSubmit} disabled={submitting} size="sm">
            {submitting ? 'Grading...' : 'Submit Quiz'}
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setResult(null);
              setSelected({});
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
          </Button>
        )}
      </div>
    </Card>
  );
}
