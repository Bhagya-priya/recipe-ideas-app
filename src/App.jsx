import React, { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import MealCard from './components/MealCard'
import MealModal from './components/MealModal'

const API_LOOKUP = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='

export default function App() {
  const [query, setQuery] = useState('')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMeal, setSelectedMeal] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites') || '[]')
    } catch {
      return []
    }
  })
  const [mood, setMood] = useState('all')

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  // ✅ Universal search (name → ingredient → category)
  async function searchMeals(query) {
    if (!query) {
      setError('Please enter a search term.')
      setMeals([])
      return
    }

    setLoading(true)
    setError('')
    setMeals([])

    try {
      // 1️⃣ Try searching by meal name
      const byName = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`)
      if (!byName.ok) throw new Error('Network error (name search)')
      const nameData = await byName.json()

      if (nameData.meals) {
        setMeals(nameData.meals)
        return
      }

      // 2️⃣ Try searching by ingredient
      const byIngredient = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(query)}`)
      if (!byIngredient.ok) throw new Error('Network error (ingredient search)')
      const ingredientData = await byIngredient.json()

      if (ingredientData.meals) {
        setMeals(ingredientData.meals)
        return
      }

      // 3️⃣ Try searching by category
      const byCategory = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(query)}`)
      const categoryData = await byCategory.json()
      if (categoryData.meals) {
        setMeals(categoryData.meals)
        return
      }

      setError(`No meals found for "${query}". Try another keyword.`)
    } catch (e) {
      setError('Failed to fetch meals. ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  async function openMeal(id) {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(API_LOOKUP + id)
      if (!res.ok) throw new Error('Network error')
      const data = await res.json()
      if (data.meals && data.meals[0]) setSelectedMeal(data.meals[0])
      else setError('Could not load meal details.')
    } catch (e) {
      setError('Failed to fetch meal details. ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  function toggleFavorite(meal) {
    const exists = favorites.find(m => m.idMeal === meal.idMeal)
    if (exists) setFavorites(favorites.filter(m => m.idMeal !== meal.idMeal))
    else setFavorites([meal, ...favorites])
  }

  // Mood filters (Quick = shorter names, Comfort = cozy foods)
  const filteredMeals = meals.filter(m => {
    if (mood === 'all') return true
    if (mood === 'quick') return m.strMeal && m.strMeal.length <= 25
    if (mood === 'comfort') return m.strMeal && m.strMeal.toLowerCase().includes('pie' || 'stew' || 'casserole')
    return true
  })

  return (
    <div className="min-h-screen p-4 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">Recipe Ideas</h1>
        <p className="text-sm text-gray-600">
          For Taylor — find recipes by keyword, mood, or save favorites.
        </p>
      </header>

      <SearchBar
        onSearch={(q) => {
          setQuery(q)
          searchMeals(q)
        }}
        onQuickPick={(ing) => {
          setQuery(ing)
          searchMeals(ing)
        }}
        query={query}
      />

      <div className="flex items-center gap-3 mt-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setMood('all')}
            className={`px-3 py-1 rounded ${mood === 'all' ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            All
          </button>
          <button
            onClick={() => setMood('quick')}
            className={`px-3 py-1 rounded ${mood === 'quick' ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            Quick
          </button>
          <button
            onClick={() => setMood('comfort')}
            className={`px-3 py-1 rounded ${mood === 'comfort' ? 'bg-blue-600 text-white' : 'bg-white'}`}
          >
            Comfort
          </button>
        </div>

        <div className="ml-auto">
          <button
            onClick={() => {
              setMeals(favorites)
              setError('')
            }}
            className="px-3 py-1 bg-yellow-400 rounded"
          >
            View Favorites ({favorites.length})
          </button>
        </div>
      </div>

      <main className="mt-6">
        {loading && <div className="text-center py-8">Loading...</div>}
        {error && <div className="text-red-600 py-4">{error}</div>}
        {!loading && !error && filteredMeals.length === 0 && (
          <div className="text-gray-600">
            No results yet. Try searching for “pizza”, “biryani”, “chicken”, or “rice”.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
          {filteredMeals.map(meal => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              onOpen={() => openMeal(meal.idMeal)}
              onFav={() => toggleFavorite(meal)}
              isFav={!!favorites.find(m => m.idMeal === meal.idMeal)}
            />
          ))}
        </div>
      </main>

      {selectedMeal && (
        <MealModal
          meal={selectedMeal}
          onClose={() => setSelectedMeal(null)}
          onFav={() => toggleFavorite(selectedMeal)}
          isFav={!!favorites.find(m => m.idMeal === selectedMeal.idMeal)}
        />
      )}

      <footer className="mt-8 text-xs text-gray-500">
        Data from TheMealDB (themealdb.com)
      </footer>
    </div>
  )
}
