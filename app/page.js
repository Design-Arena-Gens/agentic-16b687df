'use client';

import { useState, useEffect } from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const CATEGORIES = ['Strength', 'Cardio', 'Yoga', 'HIIT', 'Rest', 'Custom'];
const CATEGORY_COLORS = {
  'Strength': '#FF6B6B',
  'Cardio': '#4ECDC4',
  'Yoga': '#95E1D3',
  'HIIT': '#F38181',
  'Rest': '#A8E6CF',
  'Custom': '#FFD93D'
};

export default function WorkoutPlanner() {
  const [workouts, setWorkouts] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);
  const [editingDay, setEditingDay] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('workoutPlan');
    if (saved) {
      setWorkouts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('workoutPlan', JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (day, category, exercises, duration) => {
    setWorkouts(prev => ({
      ...prev,
      [day]: { category, exercises, duration }
    }));
    setEditingDay(null);
  };

  const deleteWorkout = (day) => {
    setWorkouts(prev => {
      const updated = { ...prev };
      delete updated[day];
      return updated;
    });
  };

  const WorkoutForm = ({ day, existing }) => {
    const [category, setCategory] = useState(existing?.category || 'Strength');
    const [exercises, setExercises] = useState(existing?.exercises || '');
    const [duration, setDuration] = useState(existing?.duration || '30');

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          maxWidth: '400px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto'
        }}>
          <h2 style={{ margin: '0 0 20px 0', fontSize: '24px' }}>{day}</h2>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '2px solid #e0e0e0',
                fontSize: '16px'
              }}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Exercises</label>
            <textarea
              value={exercises}
              onChange={(e) => setExercises(e.target.value)}
              placeholder="e.g., Push-ups 3x10, Squats 3x15"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '2px solid #e0e0e0',
                fontSize: '16px',
                minHeight: '100px',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Duration (min)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '2px solid #e0e0e0',
                fontSize: '16px'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => addWorkout(day, category, exercises, duration)}
              style={{
                flex: 1,
                padding: '14px',
                background: '#007AFF',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Save
            </button>
            <button
              onClick={() => setEditingDay(null)}
              style={{
                flex: 1,
                padding: '14px',
                background: '#f0f0f0',
                color: '#333',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  const WorkoutCard = ({ day, workout }) => (
    <div
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        borderLeft: `4px solid ${CATEGORY_COLORS[workout.category]}`
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
        <div>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 600 }}>{day}</h3>
          <span style={{
            display: 'inline-block',
            padding: '4px 8px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 600,
            background: CATEGORY_COLORS[workout.category],
            color: '#fff'
          }}>
            {workout.category}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setEditingDay(day)}
            style={{
              padding: '6px 12px',
              background: '#007AFF',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Edit
          </button>
          <button
            onClick={() => deleteWorkout(day)}
            style={{
              padding: '6px 12px',
              background: '#FF3B30',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Delete
          </button>
        </div>
      </div>

      <p style={{ margin: '8px 0', fontSize: '14px', color: '#666', whiteSpace: 'pre-line' }}>
        {workout.exercises}
      </p>

      <div style={{ fontSize: '14px', color: '#888', marginTop: '8px' }}>
        ⏱️ {workout.duration} min
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{
          color: 'white',
          textAlign: 'center',
          marginBottom: '24px',
          fontSize: '32px',
          fontWeight: 700
        }}>
          💪 Workout Planner
        </h1>

        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h2 style={{ margin: '0 0 16px 0', fontSize: '20px' }}>Add Workout</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
            gap: '8px'
          }}>
            {DAYS.map(day => (
              <button
                key={day}
                onClick={() => setEditingDay(day)}
                style={{
                  padding: '12px',
                  background: workouts[day] ? '#34C759' : '#007AFF',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        <div>
          {DAYS.map(day => (
            workouts[day] && (
              <WorkoutCard key={day} day={day} workout={workouts[day]} />
            )
          ))}

          {Object.keys(workouts).length === 0 && (
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '40px',
              textAlign: 'center',
              color: '#888'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏋️</div>
              <p style={{ margin: 0 }}>No workouts scheduled yet. Tap a day above to get started!</p>
            </div>
          )}
        </div>
      </div>

      {editingDay && (
        <WorkoutForm
          day={editingDay}
          existing={workouts[editingDay]}
        />
      )}
    </div>
  );
}
