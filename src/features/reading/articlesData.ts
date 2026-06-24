// 阅读文章类型定义
export interface ReadingQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  type: 'main-idea' | 'detail' | 'inference' | 'word-meaning'
}

export interface ReadingArticle {
  id: string
  title: string
  paragraphs: string[]
  translation: string[]
  lexile: number
  recommendedGrade: string
  wordCount: number
  newWordRate: number
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
  questions: ReadingQuestion[]
  keyNewWords: string[]
}

// 引入各年级文章数据
import { grade1Articles } from './articles/grade1Articles'
import { grade2Articles } from './articles/grade2Articles'
import { grade3Articles } from './articles/grade3Articles'
import { grade4Articles1 } from './articles/grade4Articles'
import { grade4Articles2 } from './articles/grade4Articles2'
import { grade5Articles1 } from './articles/grade5Articles'
import { grade5Articles2 } from './articles/grade5Articles2'
import { grade6Articles1 } from './articles/grade6Articles'
import { grade6Articles2 } from './articles/grade6Articles2'
import { grade7Articles1 } from './articles/grade7Articles'
import { grade7Articles2 } from './articles/grade7Articles2'
import { grade8Articles1 } from './articles/grade8Articles'
import { grade8Articles2 } from './articles/grade8Articles2'
import { grade9Articles1 } from './articles/grade9Articles'
import { grade9Articles2 } from './articles/grade9Articles2'

// 合并所有文章数据
export const READING_ARTICLES: ReadingArticle[] = [
  ...grade1Articles,
  ...grade2Articles,
  ...grade3Articles,
  ...grade4Articles1,
  ...grade4Articles2,
  ...grade5Articles1,
  ...grade5Articles2,
  ...grade6Articles1,
  ...grade6Articles2,
  ...grade7Articles1,
  ...grade7Articles2,
  ...grade8Articles1,
  ...grade8Articles2,
  ...grade9Articles1,
  ...grade9Articles2
]

// 按年级分类的文章数据
export const GRADE_ARTICLES: Record<string, ReadingArticle[]> = {
  G1: grade1Articles,
  G2: grade2Articles,
  G3: grade3Articles,
  G4: [...grade4Articles1, ...grade4Articles2],
  G5: [...grade5Articles1, ...grade5Articles2],
  G6: [...grade6Articles1, ...grade6Articles2],
  G7: [...grade7Articles1, ...grade7Articles2],
  G8: [...grade8Articles1, ...grade8Articles2],
  G9: [...grade9Articles1, ...grade9Articles2]
}

// 获取指定年级的文章
export function getArticlesByGrade(grade: string): ReadingArticle[] {
  return GRADE_ARTICLES[grade] || []
}

// 获取指定难度的文章
export function getArticlesByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): ReadingArticle[] {
  return READING_ARTICLES.filter(article => article.difficulty === difficulty)
}

// 获取指定分类的文章
export function getArticlesByCategory(category: string): ReadingArticle[] {
  return READING_ARTICLES.filter(article => article.category === category)
}

// 获取推荐给指定年级的文章（包含该年级及以下年级的文章）
export function getRecommendedArticles(grade: string): ReadingArticle[] {
  const gradeOrder = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9']
  const gradeIndex = gradeOrder.indexOf(grade)
  if (gradeIndex === -1) return []
  
  const recommendedGrades = gradeOrder.slice(0, gradeIndex + 1)
  return READING_ARTICLES.filter(article => 
    recommendedGrades.some(g => article.recommendedGrade.includes(g))
  )
}