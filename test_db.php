<?php
    require 'db_config.php';

    $stmt = $pdo->query("SELECT NOW()");
    echo "Connected! Current time: " . $stmt->fetchColumn();
?>