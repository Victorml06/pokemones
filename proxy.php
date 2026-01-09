<?php
// proxy.php
// Script sencillo para saltar restricciones CORS en desarrollo (XAMPP)

if (isset($_GET['url'])) {
    $url = $_GET['url'];
    
    // Seguridad básica: solo permitir peticiones a la API de ANHQV
    if (strpos($url, 'anhqv-stats.es') !== false) {
        
        // Inicializar cURL para hacer la petición al servidor real
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        
        // Opcional: Ignorar verificación SSL si el certificado de ellos da problemas
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        
        $response = curl_exec($ch);
        
        if (curl_errno($ch)) {
            http_response_code(500);
            echo json_encode(['error' => curl_error($ch)]);
        } else {
            // Reenviar el JSON tal cual
            header('Content-Type: application/json');
            header('Access-Control-Allow-Origin: *'); // Permitir todo localmente
            echo $response;
        }
        
        curl_close($ch);
        
    } else {
        http_response_code(403);
        echo json_encode(['error' => 'Dominio no permitido por este proxy.']);
    }
} else {
    echo json_encode(['error' => 'Falta el parámetro URL.']);
}
?>
