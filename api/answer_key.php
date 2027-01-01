<?php
declare(strict_types=1);

return [
    'kktp' => 75,
    'pg' => [
        1 => 2, 2 => 1, 3 => 0, 4 => 2, 5 => 1,
        6 => 1, 7 => 1, 8 => 1, 9 => 1, 10 => 1,
        11 => 0, 12 => 1, 13 => 1, 14 => 2, 15 => 1,
        16 => 2, 17 => 1, 18 => 2, 19 => 1, 20 => 2,
    ],
    'pgk' => [
        1 => [0, 2],
        2 => [0, 2],
        3 => [0, 1],
        4 => [0, 1],
        5 => [1, 2],
        6 => [0, 1],
        7 => [1, 3],
        8 => [0, 1],
        9 => [0, 1],
        10 => [1, 2],
    ],
    'match' => [
        1 => 'E', 2 => 'D', 3 => 'A', 4 => 'F', 5 => 'C',
        6 => 'G', 7 => 'B', 8 => 'I', 9 => 'H', 10 => 'J',
    ],
    'isian' => [
        1 => ['exact' => false, 'accept' => ['syntax error', 'kesalahan sintaks', 'error sintaks', 'sintaks']],
        2 => ['exact' => false, 'accept' => ['scratch cat', 'kucing scratch', 'sprite cat', 'cat', 'sprite kucing']],
        3 => ['exact' => true, 'accept' => ['1010']],
        4 => ['exact' => true, 'accept' => ['f']],
        5 => ['exact' => false, 'accept' => ['modularisasi', 'fungsi', 'prosedur', 'my blocks', 'sub-program', 'subprogram']],
        6 => ['exact' => true, 'accept' => ['4']],
        7 => ['exact' => false, 'accept' => ['blockly', 'google blockly']],
        8 => ['exact' => false, 'accept' => ['debugging', 'debug']],
        9 => ['exact' => false, 'accept' => ['oktal', 'octal', 'basis 8']],
        10 => ['exact' => false, 'accept' => ['numerik', 'literasi numerik']],
    ],
];
