# Database Documentation

## Overview
Luminara uses PostgreSQL as the primary database for storing user data, learning progress, lessons, exercises, and achievements.

## Tables

### users
Stores user account information including personal details and preferences.
- **id**: Unique user identifier (UUID)
- **email**: User email address (unique)
- **password_hash**: Hashed password
- **profile_picture_url**: URL to user's profile picture
- **account_status**: active, suspended, deleted

### user_progress
Tracks overall learning progress for each user per language.
- **user_id**: Reference to user
- **language_code**: Language being learned (e.g., 'es', 'fr')
- **current_level**: Beginner, Intermediate, Advanced
- **total_points**: Accumulated points
- **current_streak**: Current consecutive day streak
- **longest_streak**: Longest streak achieved

### lessons
Language learning lessons organized by language and level.
- **language_code**: Target language
- **level**: Difficulty level
- **content**: JSONB with lesson structure
- **vocabulary**: JSONB array of vocabulary items
- **grammar_points**: JSONB array of grammar topics

### user_lesson_progress
Tracks individual lesson completion progress.
- **status**: not_started, in_progress, completed
- **score**: Lesson score (0-100)
- **attempts**: Number of attempts
- **time_spent_seconds**: Total time spent

### exercises
Practice exercises for lessons.
- **exercise_type**: multiple_choice, fill_blank, translation, speaking
- **options**: JSONB array of answer options
- **correct_answer**: The correct answer
- **difficulty_level**: easy, medium, hard

### user_exercise_results
Results of individual exercise attempts.
- **user_answer**: User's submitted answer
- **is_correct**: Boolean result
- **time_taken_seconds**: Time spent on exercise

### speech_practice
Records speech practice sessions.
- **target_text**: Text to be pronounced
- **user_audio_url**: URL to uploaded audio
- **accuracy_score**: Pronunciation accuracy (0-100)
- **feedback**: AI-generated feedback

### achievements
Definition of badges and achievements.
- **name**: Achievement name
- **criteria**: JSONB with unlock conditions
- **icon_url**: Achievement icon URL

### user_achievements
Tracks unlocked achievements for each user.

### parental_controls
Manages parental oversight for child accounts.
- **daily_time_limit_minutes**: Maximum daily usage
- **content_filter_level**: Filter level for content
- **screen_time_analytics**: JSONB with usage analytics

### vocabulary
Master vocabulary list.
- **language_code**: Language of the word
- **pronunciation**: IPA pronunciation
- **difficulty_level**: Beginner, Intermediate, Advanced

### user_vocabulary
Tracks vocabulary learning for each user.
- **familiarity_score**: 0-100 score of word familiarity
- **times_seen**: Number of times user has encountered word

## Relationships

```
users (1) ──→ (many) user_progress
users (1) ──→ (many) user_lesson_progress
users (1) ──→ (many) user_exercise_results
users (1) ──→ (many) speech_practice
users (1) ──→ (many) user_achievements
users (1) ──→ (many) parental_controls
users (1) ──→ (many) user_vocabulary

lessons (1) ──→ (many) user_lesson_progress
lessons (1) ──→ (many) exercises

exercises (1) ──→ (many) user_exercise_results

achievements (1) ──→ (many) user_achievements

vocabulary (1) ──→ (many) user_vocabulary
```

## Setup

```bash
# Install PostgreSQL
sudo apt-get install postgresql

# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE luminara;

# Connect to database
\c luminara

# Run schema
\i database/schema.sql
```

## Performance Optimization

- Indexes on frequently queried fields (user_id, email, lesson_id)
- Partition user_exercise_results by user_id for large datasets
- Use connection pooling (PgBouncer)
- Regular vacuum and analyze operations
- Archive old speech_practice records after 90 days
