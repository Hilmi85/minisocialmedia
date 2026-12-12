<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class UsersController extends Controller
{
    /**
     * Discover people to follow or message.
     */
    public function index(Request $request)
    {
        $authUser = JWTAuth::parseToken()->authenticate();

        $query = User::query()
            ->where('id', '!=', $authUser->id)
            ->withCount('posts');

        if ($search = trim((string) $request->query('q'))) {
            $query->where(function ($builder) use ($search) {
                $builder->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $users = $query->orderBy('name')->limit(50)->get();

        return response()->json([
            'success' => true,
            'data' => $users,
        ]);
    }

    /**
     * Show a single member's public profile.
     */
    public function show(int $id)
    {
        $user = User::withCount('posts')->find($id);

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'Pengguna tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $user,
        ]);
    }
}
