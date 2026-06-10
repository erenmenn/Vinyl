<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

/**
 * @group Products
 *
 * APIs for managing products
 */
class ProductController extends Controller
{
    /**
     * List Products
     *
     * Get a paginated list of products. Supports searching by name.
     * 
     * @queryParam search string Optional. Search keyword. Example: laptop
     */
    public function index(Request $request)
    {
        $query = Product::with('category');

        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        return response()->json($query->paginate(10));
    }

    /**
     * Create Product
     *
     * Create a new product. Supports image upload.
     * 
     * @authenticated
     * @bodyParam category_id int required Category ID. Example: 1
     * @bodyParam name string required The name of the product. Example: MacBook Pro
     * @bodyParam description string Optional description.
     * @bodyParam price float required Price. Example: 1999.99
     * @bodyParam image file Optional. Product image.
     */
    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'image' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $data = $request->except('image');

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product = Product::create($data);

        return response()->json($product->load('category'), 201);
    }

    /**
     * Show Product
     *
     * Get details of a specific product.
     */
    public function show(Product $product)
    {
        return response()->json($product->load('category'));
    }

    /**
     * Update Product
     *
     * Update a specific product. Supports image upload.
     * 
     * @authenticated
     * @bodyParam _method string required Must be PUT or PATCH since forms can't do PUT file uploads. Example: PUT
     */
    public function update(Request $request, Product $product)
    {
        $request->validate([
            'category_id' => 'sometimes|exists:categories,id',
            'name' => 'sometimes|string|max:255',
            'price' => 'sometimes|numeric',
            'image' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $data = $request->except('image');

        if ($request->hasFile('image')) {
            // Delete old image
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product->update($data);

        return response()->json($product->load('category'));
    }

    /**
     * Delete Product
     *
     * Delete a specific product and its image.
     * 
     * @authenticated
     */
    public function destroy(Product $product)
    {
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }
        
        $product->delete();
        return response()->json(null, 204);
    }
}
