<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
date_default_timezone_set('America/Fortaleza');

function resposta(int $code, array $dados): never {
    http_response_code($code);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

$supabaseUrl = 'https://brmfkbimlrazkgrdimpm.supabase.co';
$supabaseKey = 'sb_publishable_o0Ec1vdD2WdhKWGbqZKOZA_IF5VrABF';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    resposta(405, ['ok' => false, 'erros' => ['Use o método POST.']]);
}
if (!empty($_POST['website'])) { // honeypot anti-bot
    resposta(200, ['ok' => true, 'id' => 0, 'distro' => 'ubuntu', 'motivo' => 'Obrigado!']);
}

$opcoes = [
    'nivel'       => ['iniciante', 'intermediario', 'avancado'],
    'uso'         => ['escritorio', 'programacao', 'jogos', 'servidor', 'seguranca'],
    'hardware'    => ['antigo', 'moderno'],
    'preferencia' => ['estabilidade', 'novidades'],
];
$erros = [];
$nome     = trim((string)($_POST['nome'] ?? ''));
$email    = trim((string)($_POST['email'] ?? ''));
$msg      = trim((string)($_POST['mensagem'] ?? ''));
$idEditar = (int)($_POST['id'] ?? 0);

if (mb_strlen($nome) < 2 || mb_strlen($nome) > 80)        $erros[] = 'Nome deve ter de 2 a 80 caracteres.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 120) $erros[] = 'E-mail inválido.';
if (mb_strlen($msg) > 500)                                  $erros[] = 'Observações passam de 500 caracteres.';
$resp = [];
foreach ($opcoes as $campo => $validos) {
    $v = (string)($_POST[$campo] ?? '');
    if (!in_array($v, $validos, true)) $erros[] = "Valor inválido em '$campo'.";
    $resp[$campo] = $v;
}
if ($erros) resposta(422, ['ok' => false, 'erros' => $erros]);

$regras = [
    'nivel' => [
        'iniciante'     => ['mint' => 3, 'ubuntu' => 2, 'pop' => 1, 'manjaro' => 1],
        'intermediario' => ['fedora' => 2, 'debian' => 2, 'pop' => 1, 'opensuse' => 1, 'ubuntu' => 1],
        'avancado'      => ['arch' => 3, 'debian' => 1, 'opensuse' => 1, 'fedora' => 1],
    ],
    'uso' => [
        'escritorio'  => ['mint' => 2, 'ubuntu' => 1],
        'programacao' => ['fedora' => 2, 'ubuntu' => 1, 'pop' => 1, 'arch' => 1],
        'jogos'       => ['pop' => 2, 'manjaro' => 2, 'fedora' => 1, 'arch' => 1],
        'servidor'    => ['debian' => 3, 'alma' => 3, 'ubuntu' => 1],
        'seguranca'   => ['kali' => 4],
    ],
    'hardware' => [
        'antigo'  => ['mint' => 1, 'debian' => 1],
        'moderno' => ['fedora' => 1, 'arch' => 1, 'pop' => 1],
    ],
    'preferencia' => [
        'estabilidade' => ['debian' => 2, 'alma' => 1, 'ubuntu' => 1, 'mint' => 1],
        'novidades'    => ['fedora' => 2, 'arch' => 2, 'manjaro' => 1, 'opensuse' => 1],
    ],
];
$pontos = array_fill_keys(['ubuntu','debian','mint','fedora','arch','manjaro','opensuse','pop','kali','alma'], 0);
foreach ($regras as $campo => $mapa) {
    foreach ($mapa[$resp[$campo]] as $distro => $p) $pontos[$distro] += $p;
}
arsort($pontos);
$distro = (string)array_key_first($pontos);

$nomes = ['ubuntu'=>'Ubuntu','debian'=>'Debian','mint'=>'Linux Mint','fedora'=>'Fedora','arch'=>'Arch Linux',
          'manjaro'=>'Manjaro','opensuse'=>'openSUSE','pop'=>'Pop!_OS','kali'=>'Kali Linux','alma'=>'AlmaLinux'];
$motivo = sprintf(
    '%s combina com seu perfil: nível %s, uso em %s, computador %s e preferência por %s.',
    $nomes[$distro], $resp['nivel'], $resp['uso'], $resp['hardware'], $resp['preferencia']
);

// Envia para o Supabase: POST (inserir) ou PATCH (alterar)
$dadosSupabase = [
    'nome'        => $nome,
    'email'       => $email,
    'mensagem'    => $msg,
    'nivel'       => $resp['nivel'],
    'uso'         => $resp['uso'],
    'hardware'    => $resp['hardware'],
    'preferencia' => $resp['preferencia'],
    'recomendada' => $distro,
];

$metodo = $idEditar > 0 ? 'PATCH' : 'POST';
$endpoint = $idEditar > 0
    ? "$supabaseUrl/rest/v1/pedidos?id=eq.$idEditar"
    : "$supabaseUrl/rest/v1/pedidos";

$ch = curl_init($endpoint);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST  => $metodo,
    CURLOPT_POSTFIELDS     => json_encode($dadosSupabase, JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER     => [
        "apikey: $supabaseKey",
        "Authorization: Bearer $supabaseKey",
        "Content-Type: application/json",
        "Prefer: return=representation"
    ],
]);

$res = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode < 200 || $httpCode >= 300) {
    resposta(500, ['ok' => false, 'erros' => ['Erro ao salvar no Supabase. Verifique URL, Key e se o RLS está desativado.']]);
}

$registro = json_decode((string)$res, true);
if ($idEditar > 0 && empty($registro)) {
    resposta(404, ['ok' => false, 'erros' => ["Nenhum pedido encontrado com o ID #$idEditar para alterar."]]);
}

$idFinal = $registro[0]['id'] ?? $idEditar;
$acaoTexto = $idEditar > 0 ? ' (Pedido alterado!)' : '';

resposta(200, [
    'ok'     => true,
    'id'     => $idFinal,
    'distro' => $distro,
    'motivo' => $motivo . $acaoTexto
]);
