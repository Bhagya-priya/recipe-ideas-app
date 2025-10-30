import React from 'react'

function getIngredients(meal){
  const list = []
  for(let i=1;i<=20;i++){
    const ing = meal['strIngredient'+i]
    const measure = meal['strMeasure'+i]
    if(ing && ing.trim()) list.push((measure?measure+' ':'') + ing)
  }
  return list
}

export default function MealModal({meal, onClose, onFav, isFav}){
  const ingredients = getIngredients(meal)
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded shadow-lg p-4 max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-bold">{meal.strMeal}</h2>
          <div className="space-x-2">
            <button onClick={onFav} className="px-3 py-1 bg-yellow-300 rounded">{isFav ? 'Unfav' : 'Fav'}</button>
            <button onClick={onClose} className="px-3 py-1 bg-gray-200 rounded">Close</button>
          </div>
        </div>

        <img src={meal.strMealThumb} alt="" className="w-full h-60 object-cover rounded mt-3" />

        <section className="mt-3">
          <h3 className="font-semibold">Ingredients</h3>
          <ul className="list-disc list-inside">
            {ingredients.map((it,idx)=><li key={idx}>{it}</li>)}
          </ul>
        </section>

        <section className="mt-3">
          <h3 className="font-semibold">Instructions</h3>
          <p className="whitespace-pre-line">{meal.strInstructions}</p>
        </section>

        {meal.strYoutube && (
          <section className="mt-3">
            <h3 className="font-semibold">Video</h3>
            <div className="mt-2">
              <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="text-blue-600 underline">Watch on YouTube</a>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
