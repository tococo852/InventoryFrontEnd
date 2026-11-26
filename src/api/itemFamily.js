import api from "./axios"

export const itemsFamilyApi = {
  async getAll() {
    const res = await api.get('/itemFamilies')
    return res.data
  },
  async getOne(id) {
    const res = await api.get(`/itemFamilies/${id}`)
    return res.data
  },
  async update(id, item) {

    const formData = new FormData()

    Object.entries(item).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      // If the value is a File object, append it directly
      if (value instanceof File) {
        formData.append(key, value)
      } 
      // If it's an object or array (like Category or variant_list), convert to JSON string
      else if (typeof value === 'object') {
        formData.append(key, JSON.stringify(value))
      } 
      // Primitive values (strings, numbers, booleans)
      else {
        formData.append(key, value)
      }
    }
  })

    const res = await api.put(`/items/family/${id}`, formData)
    return res.data
  },
  async delete(id) {
    const res = await api.delete(`/itemFamilies/${id}`)
    return res.data
  },
  async deleteCategory(id, category_id) {
    const res = await api.delete(`/itemFamilies/categories/${id}`, {category_id})
    return res.data
  }

}