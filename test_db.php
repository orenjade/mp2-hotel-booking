<?php
    require 'db.php';

    $stmt = $pdo->query("SELECT NOW()");
    echo "Connected! Current time: " . $stmt->fetchColumn();
?>