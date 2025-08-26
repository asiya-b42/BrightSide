// QuestManager.ts
// This service manages quests for the EQ Bot.

export interface Quest {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  experiencePoints: number;
  category: 'daily' | 'weekly' | 'achievement';
  difficulty: 'easy' | 'medium' | 'hard';
  evaluationType: 'text_analysis' | 'emotion_detection' | 'gratitude_check' | 'stress_identification' | 'empathy_assessment' | 'self_care_planning' | 'growth_reflection';
  requiredKeywords?: string[];
  minWordCount?: number;
  maxWordCount?: number;
  evaluationCriteria: {
    keywords: string[];
    sentiment: 'positive' | 'negative' | 'neutral' | 'any';
    emotionTypes?: string[];
    minScore?: number;
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  requirement: string;
}

export interface UserProgress {
  level: number;
  experience: number;
  completedQuests: string[];
  streak: number;
  lastCompletedDate?: Date;
  badges: Badge[];
}

class QuestManager {
  private quests: Quest[] = [];
  private userProgress: UserProgress = {
    level: 1,
    experience: 0,
    completedQuests: [],
    streak: 0,
    badges: [
      { id: 'first_quest', name: 'First Steps', description: 'Complete your first quest', icon: '🌟', isUnlocked: false, requirement: 'Complete 1 quest' },
      { id: 'streak_3', name: 'Consistent', description: 'Maintain a 3-day streak', icon: '🔥', isUnlocked: false, requirement: '3-day streak' },
      { id: 'streak_7', name: 'Dedicated', description: 'Maintain a 7-day streak', icon: '💪', isUnlocked: false, requirement: '7-day streak' },
      { id: 'level_5', name: 'Rising Star', description: 'Reach level 5', icon: '⭐', isUnlocked: false, requirement: 'Reach level 5' },
      { id: 'level_10', name: 'Emotion Master', description: 'Reach level 10', icon: '👑', isUnlocked: false, requirement: 'Reach level 10' },
      { id: 'all_daily', name: 'Daily Champion', description: 'Complete all daily quests', icon: '📅', isUnlocked: false, requirement: 'Complete all daily quests' },
    ]
  };

  constructor() {
    this.quests = [
      { 
        id: '1', 
        title: 'Daily Reflection', 
        description: 'Share one positive thought about your day. Write at least 20 words describing something good that happened.', 
        isCompleted: false, 
        experiencePoints: 10, 
        category: 'daily', 
        difficulty: 'easy',
        evaluationType: 'text_analysis',
        minWordCount: 20,
        evaluationCriteria: {
          keywords: ['good', 'positive', 'happy', 'great', 'wonderful', 'amazing', 'enjoyed', 'loved', 'appreciated', 'blessed'],
          sentiment: 'positive',
          minScore: 0.6
        }
      },
      { 
        id: '2', 
        title: 'Mindfulness Moment', 
        description: 'Describe a 5-minute mindfulness exercise you completed. What did you focus on and how did it make you feel?', 
        isCompleted: false, 
        experiencePoints: 15, 
        category: 'daily', 
        difficulty: 'medium',
        evaluationType: 'emotion_detection',
        minWordCount: 30,
        evaluationCriteria: {
          keywords: ['breath', 'meditation', 'mindful', 'calm', 'peaceful', 'relaxed', 'focused', 'present', 'aware', 'centered'],
          sentiment: 'positive',
          emotionTypes: ['calm', 'peaceful', 'relaxed'],
          minScore: 0.5
        }
      },
      { 
        id: '3', 
        title: 'Emotion Explorer', 
        description: 'Identify and share three different emotions you felt today. Explain what triggered each emotion.', 
        isCompleted: false, 
        experiencePoints: 20, 
        category: 'daily', 
        difficulty: 'medium',
        evaluationType: 'emotion_detection',
        minWordCount: 40,
        evaluationCriteria: {
          keywords: ['felt', 'emotion', 'feeling', 'triggered', 'because', 'when', 'happened'],
          sentiment: 'any',
          minScore: 0.4
        }
      },
      { 
        id: '4', 
        title: 'Gratitude Practice', 
        description: 'Express gratitude for three things in your life. Be specific about why you appreciate each one.', 
        isCompleted: false, 
        experiencePoints: 15, 
        category: 'daily', 
        difficulty: 'easy',
        evaluationType: 'gratitude_check',
        minWordCount: 35,
        evaluationCriteria: {
          keywords: ['grateful', 'thankful', 'appreciate', 'blessed', 'fortunate', 'lucky', 'love', 'care', 'support', 'help'],
          sentiment: 'positive',
          minScore: 0.7
        }
      },
      { 
        id: '5', 
        title: 'Stress Detective', 
        description: 'Identify one source of stress and share a specific strategy you can use to manage it effectively.', 
        isCompleted: false, 
        experiencePoints: 25, 
        category: 'weekly', 
        difficulty: 'hard',
        evaluationType: 'stress_identification',
        minWordCount: 50,
        evaluationCriteria: {
          keywords: ['stress', 'anxiety', 'worried', 'overwhelmed', 'manage', 'cope', 'strategy', 'plan', 'solution', 'handle'],
          sentiment: 'any',
          minScore: 0.5
        }
      },
      { 
        id: '6', 
        title: 'Empathy Builder', 
        description: 'Share how you would support a friend going through a difficult time. Be specific about your approach.', 
        isCompleted: false, 
        experiencePoints: 20, 
        category: 'weekly', 
        difficulty: 'medium',
        evaluationType: 'empathy_assessment',
        minWordCount: 45,
        evaluationCriteria: {
          keywords: ['support', 'help', 'listen', 'understand', 'care', 'there', 'friend', 'difficult', 'time', 'comfort'],
          sentiment: 'positive',
          minScore: 0.6
        }
      },
      { 
        id: '7', 
        title: 'Self-Care Champion', 
        description: 'Describe one self-care activity you can do today and explain why it will benefit your well-being.', 
        isCompleted: false, 
        experiencePoints: 15, 
        category: 'daily', 
        difficulty: 'easy',
        evaluationType: 'self_care_planning',
        minWordCount: 30,
        evaluationCriteria: {
          keywords: ['self-care', 'well-being', 'health', 'relax', 'enjoy', 'benefit', 'feel better', 'take care', 'nurture', 'rest'],
          sentiment: 'positive',
          minScore: 0.6
        }
      },
      { 
        id: '8', 
        title: 'Growth Mindset', 
        description: 'Share one challenge you faced and what you learned from it. How did it help you grow?', 
        isCompleted: false, 
        experiencePoints: 30, 
        category: 'achievement', 
        difficulty: 'hard',
        evaluationType: 'growth_reflection',
        minWordCount: 60,
        evaluationCriteria: {
          keywords: ['challenge', 'learned', 'grow', 'lesson', 'experience', 'improved', 'better', 'stronger', 'overcame', 'developed'],
          sentiment: 'positive',
          minScore: 0.6
        }
      },
    ];
  }

  getQuests(): Quest[] {
    return this.quests;
  }

  getUserProgress(): UserProgress {
    return { ...this.userProgress };
  }

  completeQuest(id: string): void {
    const quest = this.quests.find((q) => q.id === id);
    if (quest && !quest.isCompleted) {
      quest.isCompleted = true;
      this.userProgress.completedQuests.push(id);
      this.userProgress.experience += quest.experiencePoints;
      
      // Update streak
      const today = new Date().toDateString();
      const lastCompleted = this.userProgress.lastCompletedDate?.toDateString();
      if (lastCompleted === today) {
        // Already completed today, don't update streak
      } else if (lastCompleted === new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString()) {
        // Completed yesterday, increment streak
        this.userProgress.streak += 1;
      } else {
        // Break in streak, reset to 1
        this.userProgress.streak = 1;
      }
      
      this.userProgress.lastCompletedDate = new Date();
      
      // Check for level up
      this.checkLevelUp();
    }
  }

  private checkLevelUp(): void {
    const experienceForNextLevel = this.userProgress.level * 100;
    if (this.userProgress.experience >= experienceForNextLevel) {
      this.userProgress.level += 1;
      this.userProgress.experience -= experienceForNextLevel;
    }
    this.checkBadges();
  }

  private checkBadges(): void {
    // Check for first quest completion
    if (this.userProgress.completedQuests.length === 1) {
      this.unlockBadge('first_quest');
    }

    // Check for streak badges
    if (this.userProgress.streak >= 3) {
      this.unlockBadge('streak_3');
    }
    if (this.userProgress.streak >= 7) {
      this.unlockBadge('streak_7');
    }

    // Check for level badges
    if (this.userProgress.level >= 5) {
      this.unlockBadge('level_5');
    }
    if (this.userProgress.level >= 10) {
      this.unlockBadge('level_10');
    }

    // Check for all daily quests completion
    const dailyQuests = this.quests.filter(q => q.category === 'daily');
    const completedDailyQuests = dailyQuests.filter(q => q.isCompleted);
    if (completedDailyQuests.length === dailyQuests.length && dailyQuests.length > 0) {
      this.unlockBadge('all_daily');
    }
  }

  private unlockBadge(badgeId: string): void {
    const badge = this.userProgress.badges.find(b => b.id === badgeId);
    if (badge && !badge.isUnlocked) {
      badge.isUnlocked = true;
    }
  }

  getQuestsByCategory(category: 'daily' | 'weekly' | 'achievement'): Quest[] {
    return this.quests.filter(quest => quest.category === category);
  }

  getQuestsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): Quest[] {
    return this.quests.filter(quest => quest.difficulty === difficulty);
  }

  resetDailyQuests(): void {
    this.quests.forEach(quest => {
      if (quest.category === 'daily') {
        quest.isCompleted = false;
      }
    });
  }

  resetWeeklyQuests(): void {
    this.quests.forEach(quest => {
      if (quest.category === 'weekly') {
        quest.isCompleted = false;
      }
    });
  }

  evaluateQuestSubmission(questId: string, userInput: string): { 
    isCompleted: boolean; 
    score: number; 
    feedback: string; 
    earnedXP: number;
    detailedAnalysis: {
      wordCount: number;
      keywordScore: number;
      sentimentScore: number;
      emotionScore: number;
      overallScore: number;
    };
  } {
    const quest = this.quests.find(q => q.id === questId);
    if (!quest) {
      return {
        isCompleted: false,
        score: 0,
        feedback: 'Quest not found',
        earnedXP: 0,
        detailedAnalysis: {
          wordCount: 0,
          keywordScore: 0,
          sentimentScore: 0,
          emotionScore: 0,
          overallScore: 0
        }
      };
    }

    const analysis = this.analyzeSubmission(userInput, quest);
    const isCompleted = analysis.overallScore >= (quest.evaluationCriteria.minScore || 0.5);
    const earnedXP = isCompleted ? quest.experiencePoints : Math.floor(quest.experiencePoints * analysis.overallScore);

    let feedback = this.generateFeedback(quest, analysis, isCompleted);

    return {
      isCompleted,
      score: analysis.overallScore,
      feedback,
      earnedXP,
      detailedAnalysis: analysis
    };
  }

  private analyzeSubmission(userInput: string, quest: Quest): {
    wordCount: number;
    keywordScore: number;
    sentimentScore: number;
    emotionScore: number;
    overallScore: number;
  } {
    const lowerInput = userInput.toLowerCase();
    const words = userInput.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;

    // Check word count requirements
    const wordCountScore = this.calculateWordCountScore(wordCount, quest.minWordCount, quest.maxWordCount);

    // Calculate keyword score
    const keywordScore = this.calculateKeywordScore(lowerInput, quest.evaluationCriteria.keywords);

    // Calculate sentiment score
    const sentimentScore = this.calculateSentimentScore(lowerInput, quest.evaluationCriteria.sentiment);

    // Calculate emotion score
    const emotionScore = this.calculateEmotionScore(lowerInput, quest.evaluationCriteria.emotionTypes);

    // Calculate overall score (weighted average)
    const overallScore = (
      wordCountScore * 0.2 +
      keywordScore * 0.4 +
      sentimentScore * 0.3 +
      emotionScore * 0.1
    );

    return {
      wordCount,
      keywordScore,
      sentimentScore,
      emotionScore,
      overallScore: Math.min(1.0, Math.max(0.0, overallScore))
    };
  }

  private calculateWordCountScore(wordCount: number, minWords?: number, maxWords?: number): number {
    if (!minWords) return 1.0;
    
    if (wordCount < minWords) {
      return wordCount / minWords;
    }
    
    if (maxWords && wordCount > maxWords) {
      return Math.max(0.5, 1.0 - ((wordCount - maxWords) / maxWords) * 0.5);
    }
    
    return 1.0;
  }

  private calculateKeywordScore(text: string, keywords: string[]): number {
    if (keywords.length === 0) return 1.0;
    
    const foundKeywords = keywords.filter(keyword => text.includes(keyword));
    return foundKeywords.length / keywords.length;
  }

  private calculateSentimentScore(text: string, requiredSentiment: string): number {
    const positiveWords = ['good', 'great', 'wonderful', 'amazing', 'happy', 'joy', 'love', 'enjoy', 'appreciate', 'grateful', 'blessed', 'positive', 'excellent', 'fantastic', 'beautiful', 'peaceful', 'calm', 'relaxed'];
    const negativeWords = ['bad', 'terrible', 'awful', 'sad', 'angry', 'frustrated', 'worried', 'anxious', 'stress', 'hate', 'disappointed', 'upset', 'hurt', 'pain', 'suffering'];
    
    const positiveCount = positiveWords.filter(word => text.includes(word)).length;
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;
    
    const totalSentimentWords = positiveCount + negativeCount;
    if (totalSentimentWords === 0) return 0.5; // Neutral if no sentiment words found
    
    const positiveRatio = positiveCount / totalSentimentWords;
    
    switch (requiredSentiment) {
      case 'positive':
        return positiveRatio;
      case 'negative':
        return 1 - positiveRatio;
      case 'neutral':
        return Math.abs(0.5 - positiveRatio) < 0.3 ? 1.0 : 0.3;
      default:
        return 1.0; // 'any' sentiment
    }
  }

  private calculateEmotionScore(text: string, requiredEmotions?: string[]): number {
    if (!requiredEmotions || requiredEmotions.length === 0) return 1.0;
    
    const emotionKeywords: Record<string, string[]> = {
      'calm': ['calm', 'peaceful', 'serene', 'tranquil', 'relaxed', 'centered', 'mindful'],
      'happy': ['happy', 'joy', 'excited', 'elated', 'cheerful', 'content', 'pleased'],
      'sad': ['sad', 'depressed', 'melancholy', 'down', 'blue', 'unhappy', 'disappointed'],
      'angry': ['angry', 'furious', 'irritated', 'frustrated', 'mad', 'annoyed', 'upset'],
      'anxious': ['anxious', 'worried', 'nervous', 'stressed', 'tense', 'fearful', 'concerned'],
      'peaceful': ['peaceful', 'calm', 'serene', 'tranquil', 'quiet', 'still', 'gentle']
    };
    
    const foundEmotions = requiredEmotions.filter(emotion => {
      const keywords = emotionKeywords[emotion] || [];
      return keywords.some(keyword => text.includes(keyword));
    });
    
    return foundEmotions.length / requiredEmotions.length;
  }

  private generateFeedback(quest: Quest, analysis: any, isCompleted: boolean): string {
    const { wordCount, keywordScore, sentimentScore, emotionScore, overallScore } = analysis;
    
    let feedback = '';
    
    // Word count feedback
    if (quest.minWordCount && wordCount < quest.minWordCount) {
      feedback += `Try to write more - you used ${wordCount} words but need at least ${quest.minWordCount}. `;
    }
    
    // Keyword feedback
    if (keywordScore < 0.5) {
      feedback += `Include more relevant keywords related to ${quest.title.toLowerCase()}. `;
    }
    
    // Sentiment feedback
    if (quest.evaluationCriteria.sentiment === 'positive' && sentimentScore < 0.6) {
      feedback += `Try to express more positive thoughts and feelings. `;
    }
    
    // Overall feedback
    if (isCompleted) {
      feedback += `Great job! You've successfully completed this quest with a score of ${Math.round(overallScore * 100)}%. `;
    } else {
      feedback += `Keep trying! Your current score is ${Math.round(overallScore * 100)}%. Aim for at least ${Math.round((quest.evaluationCriteria.minScore || 0.5) * 100)}%. `;
    }
    
    return feedback.trim();
  }

  submitQuestResponse(questId: string, userInput: string): { 
    isCompleted: boolean; 
    score: number; 
    feedback: string; 
    earnedXP: number;
    detailedAnalysis: any;
  } {
    const evaluation = this.evaluateQuestSubmission(questId, userInput);
    
    if (evaluation.isCompleted) {
      this.completeQuest(questId);
    }
    
    return evaluation;
  }
}

const questManager = new QuestManager();
export default questManager;
