<?php

$name = "Moeid";

$name_length = strlen($name);
echo "Length of the name: " . $name_length . "\n";


$name_word_count = str_word_count($name);
echo "Number of words in the name: " . $name_word_count . "\n";

$name_reversed = strrev($name);
echo "Reversed name: " . $name_reversed . "\n";


$position = strpos($name,"o");
echo "Position of 'o' in the name: " . $position . "\n";

$name_replaced = str_replace('Moeid', 'ITS11049', $name);
echo "Name after replacing it with roll number: " . $name_replaced . "\n";

?>
