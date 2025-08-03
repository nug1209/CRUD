import { useState, useEffect } from 'react'
import { Item, getItems, createItem, updateItem, deleteItem } from './api'

function App() {
  const [items, setItems] = useState<Item[]>([])
  const [formData, setFormData] = useState<Item>({ title: '', description: '' })
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const data = await getItems()
      setItems(data)
    } catch (error) {
      console.error('Error fetching items:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (isEditing && formData.id) {
        await updateItem(formData)
      } else {
        await createItem(formData)
      }
      setFormData({ title: '', description: '' })
      setIsEditing(false)
      fetchItems()
    } catch (error) {
      console.error('Error saving item:', error)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteItem(id)
      fetchItems()
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }

  const handleEdit = (item: Item) => {
    setFormData(item)
    setIsEditing(true)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">CRUD Application</h1>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="mb-4">
          <label htmlFor="title" className="block text-gray-700 mb-2">Title</label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 mb-2">Description</label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {isEditing ? 'Update' : 'Create'}
        </button>
      </form>

      <div className="grid gap-4">
        {items.map((item) => (
          <div key={item.id} className="border p-4 rounded">
            <h2 className="text-xl font-bold">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>
            <div className="mt-4">
              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => item.id && handleDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
