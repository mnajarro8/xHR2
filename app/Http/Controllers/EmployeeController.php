<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class EmployeeController extends Controller
{
    /**
     * Return a mock list of employees as JSON for testing.
     */
    public function index(): JsonResponse
    {
        $employees = [
            [
                'id' => 1,
                'first_name' => 'Jane',
                'last_name' => 'Doe',
                'department' => 'Engineering',
                'email' => 'jane.doe@example.com',
                'phone' => '+1 555-1001',
                'address' => '123 Main St, City',
                'emergency_contact' => 'John Doe (+1 555-2001)',
                'hiring_date' => now()->subYears(3)->subMonths(2)->toDateString(),
                'timeoff_balance_days' => 12,
                'profile_photo_url' => null,
            ],
            [
                'id' => 2,
                'first_name' => 'John',
                'last_name' => 'Smith',
                'department' => 'Operations',
                'email' => 'john.smith@example.com',
                'phone' => '+1 555-1002',
                'address' => '456 Oak Ave, City',
                'emergency_contact' => 'Mary Smith (+1 555-2002)',
                'hiring_date' => now()->subYears(1)->toDateString(),
                'timeoff_balance_days' => 8,
                'profile_photo_url' => null,
            ],
            [
                'id' => 3,
                'first_name' => 'Amara',
                'last_name' => 'Lee',
                'department' => 'Quality',
                'email' => 'amara.lee@example.com',
                'phone' => '+1 555-1003',
                'address' => '789 Pine Rd, City',
                'emergency_contact' => 'Ken Lee (+1 555-2003)',
                'hiring_date' => now()->subYears(2)->subMonths(5)->toDateString(),
                'timeoff_balance_days' => 15,
                'profile_photo_url' => null,
            ],
            [
                'id' => 4,
                'first_name' => 'Carlos',
                'last_name' => 'Santos',
                'department' => 'Safety',
                'email' => 'carlos.santos@example.com',
                'phone' => '+1 555-1004',
                'address' => '321 Cedar Blvd, City',
                'emergency_contact' => 'Ana Santos (+1 555-2004)',
                'hiring_date' => now()->subMonths(7)->toDateString(),
                'timeoff_balance_days' => 5,
                'profile_photo_url' => null,
            ],
        ];

        return response()->json($employees);
    }
}


