<?php
    // db.php - using Supabase IPv4 session pooler

    $DB_HOST = "aws-1-ap-south-1.pooler.supabase.com"; // pooler host (IPv4)
    $DB_PORT = "5432";
    $DB_NAME = "postgres";
    $DB_USER = "postgres.yzbqixezqqnqzvzdikaz"; // note the full username from pooler
    $DB_PASS = "tsukkiYaki615"; // your password

    try {
        $pdo = new PDO(
            "pgsql:host=$DB_HOST;port=$DB_PORT;dbname=$DB_NAME",
            $DB_USER,
            $DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]
        );
    } catch (PDOException $e) {
        die("Database connection failed: " . $e->getMessage());
    }
?>