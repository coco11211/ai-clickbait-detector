import * as tf from '@tensorflow/tfjs-node';
import * as natural from 'natural';
import Sentiment from 'sentiment';

interface AnalysisResult {
  text: string;
  isClickbait: boolean;
  confidence: number;
  score: number;
  features: ClickbaitFeatures;
  explanation: string;
  suggestions: string[];
}

interface ClickbaitFeatures {
  hasExcessivePunctuation: boolean;
  hasAllCaps: boolean;
  hasNumbers: boolean;
  hasEmotionalWords: boolean;
  hasQuestions: boolean;
  hasSuspense: boolean;
  hasSuperlatives: boolean;
  sentimentScore: number;
  wordCount: number;
}

export class ClickbaitDetector {
  private sentiment: Sentiment;
  private tokenizer: natural.WordTokenizer;
  private model: tf.LayersModel | null = null;
  private initialized = false;

  // Clickbait patterns and keywords
  private readonly emotionalWords = [
    'shocking', 'amazing', 'unbelievable', 'incredible', 'mind-blowing',
    'jaw-dropping', 'stunning', 'awesome', 'terrible', 'horrible',
    'devastating', 'heartbreaking', 'miraculous', 'epic', 'insane',
    'crazy', 'wild', 'absurd', 'ridiculous', 'outrageous', 'savage'
  ];

  private readonly superlatives = [
    'best', 'worst', 'greatest', 'biggest', 'smallest', 'fastest',
    'slowest', 'most', 'least', 'ultimate', 'perfect', 'never',
    'always', 'everyone', 'nobody', 'everything', 'nothing'
  ];

  private readonly suspenseWords = [
    'you won\'t believe', 'what happens next', 'wait until', 'wait till',
    'the reason why', 'this is why', 'here\'s why', 'find out',
    'you need to see', 'you have to see', 'you must see', 'number',
    'will shock you', 'will surprise you', 'will amaze you'
  ];

  constructor() {
    this.sentiment = new Sentiment();
    this.tokenizer = new natural.WordTokenizer();
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      // Create a simple neural network model for clickbait detection
      this.model = await this.createModel();
      this.initialized = true;
      console.log('Clickbait detector initialized successfully');
    } catch (error) {
      console.error('Error initializing detector:', error);
      throw error;
    }
  }

  private async createModel(): Promise<tf.LayersModel> {
    // Create a simple feedforward neural network
    const model = tf.sequential({
      layers: [
        tf.layers.dense({ inputShape: [15], units: 32, activation: 'relu' }),
        tf.layers.dropout({ rate: 0.3 }),
        tf.layers.dense({ units: 16, activation: 'relu' }),
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({ units: 1, activation: 'sigmoid' })
      ]
    });

    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'binaryCrossentropy',
      metrics: ['accuracy']
    });

    // Train with synthetic data representing clickbait patterns
    await this.trainModel(model);

    return model;
  }

  private async trainModel(model: tf.LayersModel): Promise<void> {
    // Generate synthetic training data based on clickbait patterns
    const trainingData: number[][] = [];
    const labels: number[] = [];

    // Clickbait examples (label: 1)
    const clickbaitPatterns = [
      [1, 1, 1, 1, 1, 1, 1, 0.9, 8, 5, 1, 1, 1, 0.8, 0.7],  // High clickbait
      [1, 0, 1, 1, 1, 1, 0, 0.8, 10, 3, 1, 1, 0, 0.9, 0.6],
      [0, 1, 1, 1, 1, 0, 1, 0.7, 12, 4, 1, 0, 1, 0.85, 0.65],
      [1, 1, 0, 1, 1, 1, 1, 0.95, 6, 2, 1, 1, 1, 0.9, 0.75],
    ];

    // Non-clickbait examples (label: 0)
    const nonClickbaitPatterns = [
      [0, 0, 0, 0, 0, 0, 0, 0.1, 15, 0, 0, 0, 0, 0.2, 0.3],  // Low clickbait
      [0, 0, 1, 0, 0, 0, 0, 0.2, 20, 1, 0, 0, 0, 0.15, 0.25],
      [0, 0, 0, 0, 1, 0, 0, 0.15, 18, 0, 0, 0, 0, 0.3, 0.2],
      [0, 0, 0, 0, 0, 0, 1, 0.25, 16, 1, 0, 0, 0, 0.25, 0.35],
    ];

    // Add variations of patterns
    for (let i = 0; i < 250; i++) {
      const basePattern = clickbaitPatterns[i % clickbaitPatterns.length];
      const variation = basePattern.map(v => v + (Math.random() - 0.5) * 0.2);
      trainingData.push(variation);
      labels.push(1);
    }

    for (let i = 0; i < 250; i++) {
      const basePattern = nonClickbaitPatterns[i % nonClickbaitPatterns.length];
      const variation = basePattern.map(v => Math.max(0, v + (Math.random() - 0.5) * 0.15));
      trainingData.push(variation);
      labels.push(0);
    }

    // Convert to tensors
    const xs = tf.tensor2d(trainingData);
    const ys = tf.tensor2d(labels, [labels.length, 1]);

    // Train the model
    await model.fit(xs, ys, {
      epochs: 50,
      batchSize: 32,
      shuffle: true,
      verbose: 0,
      validationSplit: 0.2
    });

    // Clean up tensors
    xs.dispose();
    ys.dispose();
  }

  async analyzeText(text: string): Promise<AnalysisResult> {
    if (!this.initialized) {
      throw new Error('Detector not initialized');
    }

    // Extract features
    const features = this.extractFeatures(text);

    // Convert features to vector for ML model
    const featureVector = this.featuresToVector(features);

    // Get ML prediction
    const mlScore = await this.predictWithModel(featureVector);

    // Calculate rule-based score
    const ruleScore = this.calculateRuleBasedScore(features);

    // Combine scores (70% ML, 30% rules)
    const score = mlScore * 0.7 + ruleScore * 0.3;

    // Determine if clickbait
    const isClickbait = score > 0.5;
    const confidence = Math.abs(score - 0.5) * 2; // 0 to 1 scale

    // Generate explanation and suggestions
    const explanation = this.generateExplanation(features, score);
    const suggestions = this.generateSuggestions(features);

    return {
      text,
      isClickbait,
      confidence,
      score,
      features,
      explanation,
      suggestions
    };
  }

  async analyzeBatch(texts: string[]): Promise<AnalysisResult[]> {
    return Promise.all(texts.map(text => this.analyzeText(text)));
  }

  private extractFeatures(text: string): ClickbaitFeatures {
    const lowerText = text.toLowerCase();
    const words = this.tokenizer.tokenize(lowerText) || [];
    const sentimentResult = this.sentiment.analyze(text);

    return {
      hasExcessivePunctuation: this.hasExcessivePunctuation(text),
      hasAllCaps: this.hasAllCaps(text),
      hasNumbers: /\d/.test(text),
      hasEmotionalWords: this.hasWords(lowerText, this.emotionalWords),
      hasQuestions: text.includes('?'),
      hasSuspense: this.hasWords(lowerText, this.suspenseWords),
      hasSuperlatives: this.hasWords(lowerText, this.superlatives),
      sentimentScore: sentimentResult.score,
      wordCount: words.length
    };
  }

  private featuresToVector(features: ClickbaitFeatures): number[] {
    return [
      features.hasExcessivePunctuation ? 1 : 0,
      features.hasAllCaps ? 1 : 0,
      features.hasNumbers ? 1 : 0,
      features.hasEmotionalWords ? 1 : 0,
      features.hasQuestions ? 1 : 0,
      features.hasSuspense ? 1 : 0,
      features.hasSuperlatives ? 1 : 0,
      Math.min(Math.max(features.sentimentScore / 10, -1), 1), // Normalize sentiment
      Math.min(features.wordCount / 20, 1), // Normalize word count
      this.countMatches(features, this.emotionalWords) / 5, // Count emotional words
      this.countMatches(features, this.superlatives) / 5, // Count superlatives
      this.countMatches(features, this.suspenseWords) / 3, // Count suspense phrases
      this.getPunctuationRatio(features) / 10, // Punctuation ratio
      Math.abs(features.sentimentScore) / 10, // Sentiment intensity
      features.wordCount < 5 || features.wordCount > 20 ? 1 : 0 // Unusual length
    ];
  }

  private async predictWithModel(featureVector: number[]): Promise<number> {
    if (!this.model) return 0.5;

    const tensor = tf.tensor2d([featureVector]);
    const prediction = this.model.predict(tensor) as tf.Tensor;
    const score = (await prediction.data())[0];

    tensor.dispose();
    prediction.dispose();

    return score;
  }

  private calculateRuleBasedScore(features: ClickbaitFeatures): number {
    let score = 0;
    let maxScore = 0;

    // Weight different features
    if (features.hasExcessivePunctuation) { score += 0.15; maxScore += 0.15; } else { maxScore += 0.15; }
    if (features.hasAllCaps) { score += 0.1; maxScore += 0.1; } else { maxScore += 0.1; }
    if (features.hasNumbers) { score += 0.05; maxScore += 0.1; } else { maxScore += 0.1; }
    if (features.hasEmotionalWords) { score += 0.15; maxScore += 0.15; } else { maxScore += 0.15; }
    if (features.hasQuestions) { score += 0.08; maxScore += 0.1; } else { maxScore += 0.1; }
    if (features.hasSuspense) { score += 0.2; maxScore += 0.2; } else { maxScore += 0.2; }
    if (features.hasSuperlatives) { score += 0.12; maxScore += 0.15; } else { maxScore += 0.15; }

    // Sentiment extremes are clickbait indicators
    if (Math.abs(features.sentimentScore) > 5) {
      score += 0.1;
      maxScore += 0.15;
    } else {
      maxScore += 0.15;
    }

    return maxScore > 0 ? score / maxScore : 0.5;
  }

  private hasExcessivePunctuation(text: string): boolean {
    const punctuation = text.match(/[!?.]{2,}/g);
    return punctuation !== null && punctuation.length > 0;
  }

  private hasAllCaps(text: string): boolean {
    const words = text.split(/\s+/);
    const capsWords = words.filter(word =>
      word.length > 2 && word === word.toUpperCase() && /[A-Z]/.test(word)
    );
    return capsWords.length > 0;
  }

  private hasWords(text: string, wordList: string[]): boolean {
    return wordList.some(word => text.includes(word.toLowerCase()));
  }

  private countMatches(features: ClickbaitFeatures, wordList: string[]): number {
    // This is a simplified version - in a real implementation,
    // you'd count actual occurrences in the text
    let count = 0;
    if (features.hasEmotionalWords) count++;
    if (features.hasSuperlatives) count++;
    if (features.hasSuspense) count++;
    return count;
  }

  private getPunctuationRatio(features: ClickbaitFeatures): number {
    // Simplified - would count actual punctuation in real implementation
    return features.hasExcessivePunctuation ? 0.5 : 0.1;
  }

  private generateExplanation(features: ClickbaitFeatures, score: number): string {
    const reasons: string[] = [];

    if (score > 0.7) {
      reasons.push('This text shows strong clickbait characteristics.');
    } else if (score > 0.5) {
      reasons.push('This text has some clickbait indicators.');
    } else {
      reasons.push('This text appears to be relatively neutral.');
    }

    if (features.hasSuspense) reasons.push('Contains suspense-building phrases.');
    if (features.hasEmotionalWords) reasons.push('Uses emotional language.');
    if (features.hasSuperlatives) reasons.push('Contains superlatives or absolutes.');
    if (features.hasExcessivePunctuation) reasons.push('Has excessive punctuation.');
    if (features.hasAllCaps) reasons.push('Uses all-caps words for emphasis.');
    if (Math.abs(features.sentimentScore) > 5) reasons.push('Shows extreme sentiment.');

    return reasons.join(' ');
  }

  private generateSuggestions(features: ClickbaitFeatures): string[] {
    const suggestions: string[] = [];

    if (features.hasSuspense) {
      suggestions.push('Be more direct and specific about the content');
    }
    if (features.hasEmotionalWords) {
      suggestions.push('Use more neutral, factual language');
    }
    if (features.hasSuperlatives) {
      suggestions.push('Avoid absolute statements and superlatives');
    }
    if (features.hasExcessivePunctuation) {
      suggestions.push('Reduce excessive punctuation');
    }
    if (features.hasAllCaps) {
      suggestions.push('Avoid using all-caps words');
    }
    if (features.wordCount < 5) {
      suggestions.push('Provide more context in the headline');
    }
    if (features.wordCount > 20) {
      suggestions.push('Make the headline more concise');
    }

    if (suggestions.length === 0) {
      suggestions.push('This text looks good!');
    }

    return suggestions;
  }

  dispose(): void {
    if (this.model) {
      this.model.dispose();
      this.model = null;
    }
    this.initialized = false;
  }
}
