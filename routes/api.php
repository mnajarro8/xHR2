<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CompetencyController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\LearningController;
use App\Http\Controllers\TrainingController;
use App\Http\Controllers\SuccessionController;
use App\Http\Controllers\SelfServiceController;

Route::get('/competency', [CompetencyController::class, 'index'])->name('competency.index');
Route::post('/competency', [CompetencyController::class, 'store'])->name('competency.store');
Route::get('/employees', [EmployeeController::class, 'index'])->name('employees.index');
Route::get('/learning', [LearningController::class, 'index'])->name('learning.index');
Route::get('/training', [TrainingController::class, 'index'])->name('training.index');
Route::get('/succession', [SuccessionController::class, 'index'])->name('succession.index');
// Employee Self-Service
Route::get('/self/profile', [SelfServiceController::class, 'profile'])->name('self.profile');
Route::post('/self/profile', [SelfServiceController::class, 'updateProfile'])->name('self.profile.update');
Route::get('/self/competency', [SelfServiceController::class, 'competency'])->name('self.competency');
Route::get('/self/trainings', [SelfServiceController::class, 'trainings'])->name('self.trainings');
Route::post('/self/trainings', [SelfServiceController::class, 'requestTraining'])->name('self.trainings.request');
Route::get('/self/work-progress', [SelfServiceController::class, 'workProgress'])->name('self.work_progress');
Route::get('/self/awards', [SelfServiceController::class, 'awards'])->name('self.awards');