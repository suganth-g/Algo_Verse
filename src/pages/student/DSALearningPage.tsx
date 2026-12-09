import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Lock, CheckCircle2, Clock, ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SearchInput, Select } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { ProgressBar, Skeleton, EmptyState } from '../../components/ui/DataDisplay';
import { learningService } from '../../services/learningService';
import { CodeExample, type CodeExampleData } from '../../components/learning/CodeExample';
import { ComplexityChart } from '../../components/learning/ComplexityChart';
import { QuizInterface, type QuizData } from '../../components/learning/QuizInterface';
import { BookmarkButton, PersonalNotes } from '../../components/learning/BookmarkAndNotes';

interface RoadmapTopic {
  id: string;
  slug: string;
  title: string;
  description?: string;
  level: string;
  estimatedMinutes: number;
  prerequisiteSlugs: string[];
  relatedSlugs: string[];
  percentDone: number;
  status: string;
  isUnlocked: boolean;
  lessonCount: number;
  order: number;
}

interface TopicDetailData {
  id: string;
  slug: string;
  title: string;
  description?: string;
  level: string;
  estimatedMinutes: number;
  objectives: string[];
  prerequisiteSlugs: string[];
  relatedSlugs: string[];
  subTopics: {
    id: string;
    title: string;
    lessons: { id: string; slug: string; title: string; durationM: number; status: string; completed: boolean }[];
  }[];
}

interface LessonDetailData {
  id: string;
  slug: string;
  title: string;
  contentMd: string;
  durationM: number;
  objectives: string[];
  codeExamples?: CodeExampleData;
  exercises?: { prompt: string; hint?: string }[];
  mistakes: string[];
  interviewTips: string[];
  quizzes: { id: string; title: string }[];
}

export function DSALearningPage() {
  const { topicId } = useParams();
  const [viewTab, setViewTab] = useState('roadmap');
  const [topics, setTopics] = useState<RoadmapTopic[]>([]);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeTopic, setActiveTopic] = useState<TopicDetailData | null>(null);
  const [activeLesson, setActiveLesson] = useState<LessonDetailData | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<QuizData | null>(null);
  const [completing, setCompleting] = useState(false);

  const loadRoadmap = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const list = await learningService.getRoadmap();
      setTopics(list);
      const targetSlug = topicId && topicId !== 'topics' ? topicId : list[0]?.slug;
      if (targetSlug) {
        const detail = await learningService.getTopicDetail(targetSlug);
        setActiveTopic(detail);
        const firstPub = detail.subTopics
          ?.flatMap((s: TopicDetailData['subTopics'][0]) => s.lessons)
          .find((l: { status: string }) => l.status === 'PUBLISHED');
        if (firstPub) {
          const lesson = await learningService.getLesson(firstPub.slug);
          setActiveLesson(lesson);
          if (lesson.quizzes?.[0]) {
            const quiz = await learningService.getQuiz(lesson.quizzes[0].id);
            setActiveQuiz(quiz);
          } else {
            setActiveQuiz(null);
          }
        } else {
          setActiveLesson(null);
          setActiveQuiz(null);
        }
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load DSA curriculum');
    } finally {
      setLoading(false);
    }
  }, [topicId]);

  useEffect(() => {
    loadRoadmap();
  }, [loadRoadmap]);

  const openLesson = async (slug: string) => {
    const lesson = await learningService.getLesson(slug);
    setActiveLesson(lesson);
    if (lesson.quizzes?.[0]) {
      const quiz = await learningService.getQuiz(lesson.quizzes[0].id);
      setActiveQuiz(quiz);
    } else {
      setActiveQuiz(null);
    }
    setViewTab('lesson');
  };

  const handleMarkComplete = async () => {
    if (!activeLesson) return;
    setCompleting(true);
    try {
      await learningService.completeLesson(activeLesson.id);
      await loadRoadmap();
    } finally {
      setCompleting(false);
    }
  };

  const filteredTopics = topics.filter(
    (t) =>
      (levelFilter === 'ALL' || t.level === levelFilter) &&
      (t.title.toLowerCase().includes(query.toLowerCase()) ||
        (t.description || '').toLowerCase().includes(query.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 text-center space-y-3">
        <h1 className="text-lg font-bold">DSA Learning System Unavailable</h1>
        <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">{error}</p>
        <Button variant="outline" size="sm" onClick={loadRoadmap}>
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </Button>
      </Card>
    );
  }

  const currentIdx = topics.findIndex((t) => t.slug === activeTopic?.slug);
  const prevTopic = currentIdx > 0 ? topics[currentIdx - 1] : null;
  const nextTopic = currentIdx >= 0 && currentIdx < topics.length - 1 ? topics[currentIdx + 1] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">DSA Learning Universe</h1>
          <p className="text-xs text-[#737373] dark:text-[#A3A3A3] mt-1">
            16-Module structured curriculum from fundamentals to advanced algorithms.
          </p>
        </div>
        <Tabs
          activeTab={viewTab}
          onChange={setViewTab}
          tabs={[
            { id: 'roadmap', label: 'Roadmap (16)' },
            { id: 'lesson', label: 'Topic & Lesson' },
            { id: 'complexity', label: 'Complexity Lab' },
          ]}
        />
      </div>

      {viewTab === 'roadmap' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchInput
              placeholder="Search modules, topics, or keywords..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              options={[
                { label: 'All Levels', value: 'ALL' },
                { label: 'Beginner', value: 'BEGINNER' },
                { label: 'Intermediate', value: 'INTERMEDIATE' },
                { label: 'Advanced', value: 'ADVANCED' },
                { label: 'Expert', value: 'EXPERT' },
              ]}
            />
          </div>

          {filteredTopics.length === 0 ? (
            <EmptyState title="No matching topics" description="Try clearing your search or level filter." />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTopics.map((t) => (
                <Card
                  key={t.id}
                  hoverable
                  className={`p-4 flex flex-col justify-between space-y-3 ${
                    activeTopic?.slug === t.slug ? 'border-[#3B82F6]' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">{t.level}</Badge>
                      {!t.isUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#737373]" title={`Prerequisites: ${t.prerequisiteSlugs.join(', ')}`}>
                          <Lock className="w-3 h-3" /> Prereq
                        </span>
                      ) : t.percentDone >= 100 ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : null}
                    </div>
                    <h2 className="font-semibold text-sm">{t.title}</h2>
                    <p className="text-[11px] text-[#737373] dark:text-[#A3A3A3] line-clamp-2">{t.description}</p>
                  </div>

                  <div className="space-y-2 pt-2">
                    <ProgressBar value={t.percentDone} accent={t.percentDone >= 100} />
                    <div className="flex items-center justify-between text-[11px] text-[#737373]">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {t.estimatedMinutes}m</span>
                      <Link
                        to={`/learn/${t.slug}`}
                        onClick={() => setViewTab('lesson')}
                        className="text-[#3B82F6] font-medium hover:underline"
                      >
                        Open →
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {viewTab === 'lesson' && activeTopic && (
        <div className="space-y-6">
          {/* Topic Overview Header */}
          <Card className="p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{activeTopic.level}</Badge>
                  <Badge variant="outline">{activeTopic.estimatedMinutes} min est.</Badge>
                </div>
                <h2 className="text-xl font-bold">{activeTopic.title}</h2>
                <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">{activeTopic.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <BookmarkButton targetType="TOPIC" targetId={activeTopic.id} />
              </div>
            </div>

            {activeTopic.objectives.length > 0 && (
              <div className="text-xs space-y-1 pt-2 border-t border-[#E5E5E5] dark:border-[#262626]">
                <p className="font-semibold">Learning Objectives</p>
                <ul className="list-disc pl-4 text-[#737373] dark:text-[#A3A3A3] space-y-0.5">
                  {activeTopic.objectives.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </div>
            )}

            {/* Subtopics & Lessons list */}
            <div className="flex flex-wrap gap-2 pt-2">
              {activeTopic.subTopics.flatMap((st) => st.lessons).map((l) => (
                <Button
                  key={l.id}
                  variant={activeLesson?.id === l.id ? 'primary' : 'outline'}
                  size="sm"
                  disabled={l.status !== 'PUBLISHED'}
                  onClick={() => openLesson(l.slug)}
                >
                  {l.completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  {l.title} {l.status === 'DRAFT' ? '(Draft)' : ''}
                </Button>
              ))}
            </div>
          </Card>

          {activeLesson ? (
            <div className="space-y-6">
              <Card className="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold">{activeLesson.title}</h3>
                    <p className="text-xs text-[#737373]">{activeLesson.durationM} min read</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookmarkButton targetType="LESSON" targetId={activeLesson.id} />
                    <Button size="sm" onClick={handleMarkComplete} disabled={completing}>
                      {completing ? 'Saving...' : 'Mark Lesson Complete'}
                    </Button>
                  </div>
                </div>

                <div className="prose prose-sm dark:prose-invert max-w-none text-xs leading-relaxed">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{activeLesson.contentMd}</ReactMarkdown>
                </div>

                {(activeLesson.mistakes.length > 0 || activeLesson.interviewTips.length > 0) && (
                  <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-[#E5E5E5] dark:border-[#262626] text-xs">
                    {activeLesson.mistakes.length > 0 && (
                      <div>
                        <p className="font-semibold mb-1">Common Mistakes</p>
                        <ul className="list-disc pl-4 text-[#737373] dark:text-[#A3A3A3] space-y-1">
                          {activeLesson.mistakes.map((m) => <li key={m}>{m}</li>)}
                        </ul>
                      </div>
                    )}
                    {activeLesson.interviewTips.length > 0 && (
                      <div>
                        <p className="font-semibold mb-1">Interview Tips</p>
                        <ul className="list-disc pl-4 text-[#737373] dark:text-[#A3A3A3] space-y-1">
                          {activeLesson.interviewTips.map((tip) => <li key={tip}>{tip}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </Card>

              {activeLesson.codeExamples && <CodeExample data={activeLesson.codeExamples} />}
              {activeQuiz && <QuizInterface quiz={activeQuiz} />}
              <PersonalNotes topicId={activeTopic.id} />
            </div>
          ) : (
            <EmptyState
              title="Draft Module Content"
              description="This module is part of the 16-module curriculum roadmap. Detailed lessons are marked as Draft and scheduled for future release."
            />
          )}

          {/* Previous / Next Navigation */}
          <div className="flex items-center justify-between pt-2">
            {prevTopic ? (
              <Link to={`/learn/${prevTopic.slug}`}>
                <Button variant="outline" size="sm"><ArrowLeft className="w-3.5 h-3.5" /> {prevTopic.title}</Button>
              </Link>
            ) : <span />}
            {nextTopic && (
              <Link to={`/learn/${nextTopic.slug}`}>
                <Button variant="outline" size="sm">{nextTopic.title} <ArrowRight className="w-3.5 h-3.5" /></Button>
              </Link>
            )}
          </div>
        </div>
      )}

      {viewTab === 'complexity' && <ComplexityChart />}
    </div>
  );
}
