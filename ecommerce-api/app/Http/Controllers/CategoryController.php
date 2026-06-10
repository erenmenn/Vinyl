<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * @group Categories
 *
 * APIs for managing product categories
 */
class CategoryController extends Controller
{
    /**
     * List Categories
     *
     * Get a list of all categories.
     */
    public function index()
    {
        return response()->json(Category::all());
    }

    /**
     * Create Category
     *
     * Create a new category.
     * 
     * @authenticated
     * @bodyParam name string required The name of the category. Example: Electronics
     */
    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|max:255']);

        $category = Category::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
        ]);

        return response()->json($category, 201);
    }

    /**
     * Show Category
     *
     * Get details of a specific category.
     */
    public function show(Category $category)
    {
        return response()->json($category);
    }

    /**
     * Update Category
     *
     * Update a specific category.
     * 
     * @authenticated
     * @bodyParam name string required The name of the category. Example: Gadgets
     */
    public function update(Request $request, Category $category)
    {
        $request->validate(['name' => 'required|string|max:255']);

        $category->update([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
        ]);

        return response()->json($category);
    }

    /**
     * Delete Category
     *
     * Delete a specific category.
     * 
     * @authenticated
     */
    public function destroy(Category $category)
    {
        $categoryName = $category->name;
        $category->delete();
        return response()->json([
            'message' => "Kategori '{$categoryName}' berhasil dihapus."
        ], 200);
    }
}
