import React from 'react'

export default function MealCard({meal, onOpen, onFav, isFav}){
  return (
    <div className="bg-white rounded shadow p-3 flex flex-col">
      <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 font-semibold">{meal.strMeal}</h3>
      <div className="mt-auto flex justify-between items-center">
        <button onClick={onOpen} className="text-sm px-2 py-1 bg-blue-600 text-white rounded">View</button>
        <button onClick={onFav} className="text-sm px-2 py-1 rounded border">{isFav ? 'Unfavorite' : 'Favorite'}</button>
      </div>
    </div>
  )
}
