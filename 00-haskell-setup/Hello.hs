module Hello where

-- A type signature: greet takes a String and returns a String.
greet :: String -> String
greet name = "Hello, " ++ name ++ "!"

double :: Int -> Int
double x = 2 * x

-- Recursion instead of a loop: the sum of a list.
-- Compare with sum() in lesson 1: no index, no mutable total.
-- Case 1: the empty list sums to 0.
-- Case 2: a list with first element x and rest xs sums to x + (sum of xs).
mySum :: [Int] -> Int
mySum []       = 0
mySum (x : xs) = x + mySum xs
