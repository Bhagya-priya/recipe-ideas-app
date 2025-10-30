import React, {useState} from 'react'

export default function SearchBar({onSearch, onQuickPick, query}){
  const [value, setValue] = useState(query||'')

  function submit(e){
    e?.preventDefault()
    onSearch(value.trim())
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        aria-label="ingredient"
        value={value}
        onChange={e=>setValue(e.target.value)}
        placeholder="Enter ingredient (e.g., chicken, egg, potato)"
        className="flex-1 p-2 rounded border"
      />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Search</button>

      <div className="flex items-center gap-2 ml-2">
        <button type="button" onClick={()=>{ setValue('chicken'); onQuickPick('chicken') }} className="px-2 py-1 bg-white rounded">chicken</button>
        <button type="button" onClick={()=>{ setValue('rice'); onQuickPick('rice') }} className="px-2 py-1 bg-white rounded">rice</button>
        <button type="button" onClick={()=>{ setValue('egg'); onQuickPick('egg') }} className="px-2 py-1 bg-white rounded">egg</button>
      </div>
    </form>
  )
}
