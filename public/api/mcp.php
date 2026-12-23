<?php
declare(strict_types=1);
// Public, read-only MCP endpoint. No project submissions or private data are exposed.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('Access-Control-Allow-Origin: https://amaanity.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Allow: POST, OPTIONS'); http_response_code(405); echo json_encode(['error'=>'POST required']); exit; }
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://amaanity.com') { http_response_code(403); echo json_encode(['error'=>'Origin not allowed']); exit; }
$raw = file_get_contents('php://input', false, null, 0, 32769);
if ($raw === false || strlen($raw)>32768) { http_response_code(413); exit; }
$request = json_decode($raw, true);
if (!is_array($request) || ($request['jsonrpc'] ?? '') !== '2.0') { http_response_code(400); echo json_encode(['jsonrpc'=>'2.0','id'=>null,'error'=>['code'=>-32600,'message'=>'Invalid request']]); exit; }
$method=$request['method'] ?? '';
if ($method === 'notifications/initialized') { http_response_code(202); exit; }
$id=$request['id'] ?? null;
if ($id === null) { http_response_code(202); exit; }
$services=[['name'=>'Brand identity','url'=>'https://amaanity.com/services/brand-identity/'],['name'=>'Illustration','url'=>'https://amaanity.com/services/illustration/'],['name'=>'Print and packaging','url'=>'https://amaanity.com/services/print-packaging/'],['name'=>'Book design','url'=>'https://amaanity.com/services/book-design/'],['name'=>'3D and game art','url'=>'https://amaanity.com/services/game-art-3d/']];
$tools=[['name'=>'list_services','description'=>'List Amaanity design services and their website pages.','inputSchema'=>['type'=>'object','properties'=>(object)[]]],['name'=>'get_contact','description'=>'Get Amaanity studio contact details for an inquiry.','inputSchema'=>['type'=>'object','properties'=>(object)[]]]];
$result=null;
if ($method==='initialize') $result=['protocolVersion'=>'2025-06-18','capabilities'=>['tools'=>['listChanged'=>false]],'serverInfo'=>['name'=>'com.amaanity/studio','version'=>'1.0.0']];
elseif ($method==='ping') $result=(object)[];
elseif ($method==='tools/list') $result=['tools'=>$tools];
elseif ($method==='tools/call') { $name=$request['params']['name'] ?? ''; if($name==='list_services')$data=$services;elseif($name==='get_contact')$data=['studio'=>'Amaanity','location'=>'Online, working with clients worldwide','email'=>'amaan@amaanity.com','contactUrl'=>'https://amaanity.com/studio/#contact'];else{$result=['isError'=>true,'content'=>[['type'=>'text','text'=>'Unknown tool']]];$data=null;}if($data!==null)$result=['content'=>[['type'=>'text','text'=>json_encode($data,JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE)]]]; }
if ($result===null) echo json_encode(['jsonrpc'=>'2.0','id'=>$id,'error'=>['code'=>-32601,'message'=>'Method not found']],JSON_UNESCAPED_SLASHES);
else echo json_encode(['jsonrpc'=>'2.0','id'=>$id,'result'=>$result],JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
