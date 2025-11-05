<?php
$num1 = 10;
$num2 = 20;

function calculateSum() {
    $GLOBALS['sum'] = $GLOBALS['num1'] + $GLOBALS['num2'];
}

calculateSum();
echo "Sum of $num1 and $num2 = " . $sum;
?>
