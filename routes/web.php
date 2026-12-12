<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route('login'))->name('home');
Route::view('/login', 'auth', ['authMode' => 'login'])->name('login');
Route::view('/register', 'auth', ['authMode' => 'register'])->name('register');
Route::view('/demo', 'auth', ['authMode' => 'demo'])->name('demo');
Route::view('/app', 'app')->name('app');
