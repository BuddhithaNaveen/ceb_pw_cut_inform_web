<?php
$user = 'root';
$pass = '';
$db = 'ceb_inform';

$db = new mysqli('localhost', $user, $pass, $db) or die("unable to connect");
echo "Great Work !!!";
?>