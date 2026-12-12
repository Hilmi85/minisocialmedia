<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\JWTAuthController;
use App\Http\Controllers\UsersController;
use App\Http\Middleware\JWTMiddleware;
use App\Http\Controllers\PostsController;
use App\Http\Controllers\CommentsController;
use App\Http\Controllers\LikesController;
use App\Http\Controllers\MessagesController;

Route::prefix('v1')->group(function() {

    //AUTH
    Route::post('register', [JWTAuthController::class, 'register']);
    Route::post('login', [JWTAuthController::class, 'login']);

    Route::middleware(JWTMiddleware::class)->group(function() {
        Route::get('me', [JWTAuthController::class, 'me']);
        Route::post('logout', [JWTAuthController::class, 'logout']);

        //USERS
        Route::get('users', [UsersController::class, 'index']);
        Route::get('users/{id}', [UsersController::class, 'show']);
    });

    //POST
    Route::middleware(JWTMiddleware::class)->prefix('posts')->group(function() {
        Route::get('/', [PostsController::class, 'index']); //mengambil semua data
        Route::post('/', [PostsController::class, 'store']); //menyimpan data
        Route::get('{id}', [PostsController::class, 'show']); //mengambil detail data by ID
        Route::put('{id}', [PostsController::class, 'update']); //mengupdate data
        Route::delete('{id}', [PostsController::class, 'destroy']); //menghapus data
    });

    //COMMENTS
    Route::middleware(JWTMiddleware::class)->prefix('comments')->group(function() {
        Route::post('/', [CommentsController::class, 'store']);
        Route::delete('{id}', [CommentsController::class, 'destroy']);
    });

    //LIKES
    Route::middleware(JWTMiddleware::class)->prefix('likes')->group(function() {
        Route::post('/', [LikesController::class, 'store']);
        Route::delete('{id}', [LikesController::class, 'destroy']);
    });

    //MESSAGES
    Route::middleware(JWTMiddleware::class)->prefix('messages')->group(function() {
        Route::get('/', [MessagesController::class, 'conversations']);
        Route::post('/', [MessagesController::class, 'store']);
        Route::get('conversation/{user_id}', [MessagesController::class, 'conversation']);
        Route::get('getMessages/{user_id}', [MessagesController::class, 'getMessages']);
        Route::get('{id}', [MessagesController::class, 'show']);
        Route::delete('{id}', [MessagesController::class, 'destroy']);
    });
});
