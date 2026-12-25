import { Icon } from './Icon.jsx';
import { Button, IconButton, ActionPill, ActionBar } from './actions.jsx';
import { TopBar, useScrolled, BottomNav, NavRail, SegmentedControl, Tabs, TabPanel } from './navigation.jsx';
import { SectionHeader, Avatar, ListRow, Thumbnail, Skeleton, ListRowSkeleton, Media, CourseCard, ContinueCard, CardRow, QuickAction, Card } from './content.jsx';
import { ContentCover } from './cover.jsx';
import { Chip, Switch, Checkbox, Radio, RadioGroup, SearchField, TextField, OtpField, SelectField } from './inputs.jsx';
import { Highlight, SearchBar, SearchSuggestions, ChipRow, EmptyState } from './search.jsx';
import { ProgressRing, DownloadButton, LessonRow, ChapterGroup, QuestionHeader, AnswerOptions, NumericAnswer, ExamCard, QuestionPalette, TestTimer, StepIndicator, QuestionStats, SolutionBlock } from './lms.jsx';
import { VideoPlayer, PlaybackSettings } from './video.jsx';
import { StatusPill, ProgressBar, Snackbar } from './feedback.jsx';
import { BottomSheet, Dialog, Menu, InfoTip, InfoLine } from './overlays.jsx';
import { HintSteps } from './ai.jsx';
import { PatternSurface } from './patterns.jsx';
import { Moments } from './moments.jsx';
import { Leaderboard, Streak, Onboarding, Certificate, CertificateCard } from './motivation.jsx';
import { ExamCalculator } from './calculator.jsx';
import { Banners, NoticeRow, Disclosure, RatingPrompt, DateField, Callout } from './more.jsx';
import { Reader, PhotoUpload, ResultSummary, DateStrip, ScheduleRow, BatchSwitcher } from './study.jsx';
import { NotificationRow, ListSection, ProfileHeader, StatRow, DeviceRow } from './account.jsx';
import { StorageMeter, ConnectionBanner, SystemState } from './states.jsx';
import { LiveBadge, LiveCard, LiveChat, LivePoll, DoubtRow } from './live.jsx';
import { ResendCode, PriceTag, PlanOption, CouponField, OrderSummary, ResultPanel } from './commerce.jsx';
import { AiMark, AiAnswer, ChatMessage, AiComposer, Transcript, KeyMoments, InsightCard } from './ai.jsx';
import { MasteryLevel, TopicRow, Flashcards, QuestionList, ComparisonTable, SavedQuestionRow } from './practice.jsx';
import * as theme from './theme.js';
window.Still = { Icon, Button, IconButton, ActionPill, ActionBar, TopBar, BottomNav, NavRail, SegmentedControl, Tabs, TabPanel, SectionHeader, ListRow, Thumbnail, Skeleton, ListRowSkeleton, Media, ContentCover, CourseCard, ContinueCard, CardRow, QuickAction, Card, Avatar, Chip, Switch, Checkbox, Radio, RadioGroup, SearchField, SearchBar, SearchSuggestions, Highlight, ChipRow, EmptyState, TextField, OtpField, SelectField, StatusPill, ProgressBar, ProgressRing, DownloadButton, LessonRow, ChapterGroup, QuestionHeader, AnswerOptions, NumericAnswer, ExamCard, QuestionPalette, TestTimer, StepIndicator, QuestionStats, SolutionBlock, VideoPlayer, PlaybackSettings, Snackbar, BottomSheet, Dialog, Menu, InfoTip, AiMark, AiAnswer, ChatMessage, AiComposer, Transcript, KeyMoments, InsightCard, HintSteps, ResendCode, PriceTag, PlanOption, CouponField, OrderSummary, ResultPanel, LiveBadge, LiveCard, LiveChat, LivePoll, DoubtRow, StorageMeter, ConnectionBanner, SystemState, NotificationRow, ListSection, ProfileHeader, StatRow, DeviceRow, PatternSurface, Moments, Reader, PhotoUpload, ResultSummary, DateStrip, ScheduleRow, BatchSwitcher, Banners, NoticeRow, Disclosure, RatingPrompt, DateField, Callout, ExamCalculator, Leaderboard, Streak, Onboarding, Certificate, CertificateCard, MasteryLevel, TopicRow, Flashcards, QuestionList, ComparisonTable, SavedQuestionRow, useScrolled, theme };

// iOS Safari only applies :active (our pressed states) when a touch listener exists on the page.
if (typeof document !== 'undefined') document.addEventListener('touchstart', () => {}, { passive: true });
