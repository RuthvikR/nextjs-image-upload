<?php

use Illuminate\Support\Facades\Route;

Route::post('/upload', function () {
   $name = request('name');

    if (request()->hasFile('image')) {

        return response()->json([
            'name' => $name,
            'filename' => request()->file('image'),
        ]);
    }

    return response()->json(['error' => 'No file uploaded'], 400);
});