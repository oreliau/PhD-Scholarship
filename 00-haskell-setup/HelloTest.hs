import Test.QuickCheck
import Hello (mySum)

-- A property: mySum must agree with the built-in sum, for every list.
-- QuickCheck generates 100 random lists and checks each one.
prop_mySumMatchesSum :: [Int] -> Bool
prop_mySumMatchesSum xs = mySum xs == sum xs

main :: IO ()
main = quickCheck prop_mySumMatchesSum
