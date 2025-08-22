<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;



Route::get('/', function () {
    return Inertia::render('dashboard');
})->name('dashboard');

Route::get('/competency', function () {
    return Inertia::render('competency');
})->name('competency');

Route::get('/hr2', function () {
    return Inertia::render('hr2');
})->name('hr2');

Route::get('/ess', function () {
    return Inertia::render('ess');
})->name('ess');