import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { fetchAdminProducts, createProduct, updateProduct, deleteProduct } from './adminApi';

const AdminProducts = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const { data: products, isLoading } = useQuery({
    queryKey: ['adminProducts'],
    queryFn: fetchAdminProducts
  });

  const createMut = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      handleClose();
    },
    onError: (err) => alert(err?.response?.data?.message || err?.response?.data?.error || 'Xatolik: ' + err.message)
  });

  const updateMut = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
      handleClose();
    },
    onError: (err) => alert(err?.response?.data?.message || err?.response?.data?.error || 'Xatolik: ' + err.message)
  });

  const deleteMut = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adminProducts'] }),
    onError: (err) => alert(err?.response?.data?.message || err?.response?.data?.error || 'Xatolik: ' + err.message)
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: editingItem ? {
      name: editingItem.name || '',
      price: editingItem.price || '',
      description: editingItem.description || '',
      discount: editingItem.discount || 0,
      rating: editingItem.rating || 0,
      type: editingItem.type || '',
      size: editingItem.size || '',
      dressStyle: editingItem.dressStyle || '',
      colors: editingItem.colors ? editingItem.colors.join(', ') : '',
      pictures: editingItem.pictures ? editingItem.pictures.join(', ') : ''
    } : {
      name: '',
      price: '',
      description: '',
      discount: 0,
      rating: 0,
      type: '',
      size: '',
      dressStyle: '',
      colors: '',
      pictures: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      price: Yup.number().positive('Price must be positive').required('Price is required'),
      description: Yup.string().min(10, 'Description minimum 10 characters').required('Description is required'),
      discount: Yup.number().min(0, 'Min 0').max(100, 'Max 100'),
      rating: Yup.number().min(0, 'Min 0').max(5, 'Max 5'),
      type: Yup.string().required('Type is required'),
      size: Yup.string(),
      dressStyle: Yup.string(),
      colors: Yup.string(),
      pictures: Yup.string().required('At least one picture URL is required')
    }),
    onSubmit: (values) => {
      const payload = {
        ...values,
        price: Number(values.price),
        discount: Number(values.discount),
        rating: Number(values.rating),
        colors: values.colors ? values.colors.split(',').map(c => c.trim()).filter(Boolean) : [],
        pictures: values.pictures ? values.pictures.split(',').map(p => p.trim()).filter(Boolean) : []
      };
      if (editingItem) {
        updateMut.mutate({ id: editingItem._id, data: payload });
      } else {
        createMut.mutate(payload);
      }
    }
  });

  const handleOpen = (item = null) => {
    if (item) {
      setEditingItem(item);
    } else {
      setEditingItem(null);
    }
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    formik.resetForm();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Products</h2>
        <button 
          onClick={() => handleOpen()}
          className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          + Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                <th className="p-4 font-semibold">Image</th>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Type</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products?.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    {item.pictures?.[0] ? (
                      <img src={item.pictures[0]} alt={item.name} className="w-10 h-10 rounded-md object-contain bg-gray-100" />
                    ) : (
                      <div className="w-10 h-10 rounded-md bg-gray-200" />
                    )}
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-900">{item.name}</td>
                  <td className="p-4 text-sm text-gray-600">${item.price}</td>
                  <td className="p-4 text-sm text-gray-600">{item.type || '-'}</td>
                  <td className="p-4 text-right space-x-2">
                    <button 
                      onClick={() => handleOpen(item)}
                      className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-medium hover:bg-blue-100 transition-colors"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => {
                        if (window.confirm('Delete this product?')) {
                          deleteMut.mutate(item._id);
                        }
                      }}
                      className="px-3 py-1 bg-red-50 text-red-600 rounded-md text-xs font-medium hover:bg-red-100 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {(!products || products.length === 0) && (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-500 text-sm">No products found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6 max-h-[90vh] flex flex-col">
            <h3 className="text-xl font-bold mb-4 shrink-0">{editingItem ? 'Edit Product' : 'Add New Product'}</h3>
            <div className="overflow-y-auto flex-1 pr-2">
              <form onSubmit={formik.handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formik.values.name} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.name && formik.errors.name ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.name && formik.errors.name ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.name}</div>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input 
                      type="number" 
                      name="price"
                      value={formik.values.price} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.price && formik.errors.price ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.price && formik.errors.price ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.price}</div>
                    ) : null}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                      name="description"
                      rows="3"
                      value={formik.values.description} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.description && formik.errors.description ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.description && formik.errors.description ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.description}</div>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
                    <input 
                      type="number" 
                      name="discount"
                      value={formik.values.discount} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.discount && formik.errors.discount ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.discount && formik.errors.discount ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.discount}</div>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Rating (0-5)</label>
                    <input 
                      type="number" 
                      name="rating"
                      step="0.1"
                      value={formik.values.rating} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.rating && formik.errors.rating ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.rating && formik.errors.rating ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.rating}</div>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <input 
                      type="text"
                      name="type"
                      value={formik.values.type} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.type && formik.errors.type ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.type && formik.errors.type ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.type}</div>
                    ) : null}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Dress Style</label>
                    <input 
                      type="text"
                      name="dressStyle"
                      value={formik.values.dressStyle} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                    <input 
                      type="text"
                      name="size"
                      value={formik.values.size} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Colors (comma separated hex)</label>
                    <input 
                      type="text"
                      name="colors"
                      value={formik.values.colors} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="#000000, #ff0000"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pictures URLs (comma separated)</label>
                    <textarea 
                      name="pictures"
                      rows="2"
                      value={formik.values.pictures} 
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black ${formik.touched.pictures && formik.errors.pictures ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {formik.touched.pictures && formik.errors.pictures ? (
                      <div className="text-red-500 text-xs mt-1">{formik.errors.pictures}</div>
                    ) : null}
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6 pt-4 border-t shrink-0">
                  <button type="button" onClick={handleClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer">
                    Cancel
                  </button>
                  <button type="submit" disabled={createMut.isPending || updateMut.isPending} className="px-4 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-lg transition-colors cursor-pointer disabled:bg-gray-400">
                    {createMut.isPending || updateMut.isPending ? 'Saving...' : 'Save Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
