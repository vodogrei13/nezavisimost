<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function reply(int $code,array $data): never {http_response_code($code); echo json_encode($data,JSON_UNESCAPED_UNICODE); exit;}
$configPath = getenv('NZ_MAIL_CONFIG');
if (!$configPath || !is_file($configPath)) reply(503,['ok'=>false]);
$c = require $configPath;
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin,$c['origins'],true)) reply(403,['ok'=>false]);
header('Access-Control-Allow-Origin: '.$origin); header('Vary: Origin');
header('Access-Control-Allow-Methods: POST, OPTIONS'); header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD']==='OPTIONS') {http_response_code(204);exit;}
if ($_SERVER['REQUEST_METHOD']!=='POST') reply(405,['ok'=>false]);
if (!str_starts_with($_SERVER['CONTENT_TYPE']??'', 'application/json')) reply(415,['ok'=>false]);
$raw=file_get_contents('php://input',false,null,0,16385);
if (strlen($raw)>16384) reply(413,['ok'=>false]);
$d=json_decode($raw,true); if (!is_array($d)) reply(400,['ok'=>false]);
function field(array $d,string $key,int $max): string { $v=$d[$key]??null; if(!is_string($v)||trim($v)===''||mb_strlen($v)>$max) reply(422,['ok'=>false]); return trim($v); }
$kind=field($d,'kind',20); $types=['contact'=>'Обращение со страницы контактов','hero_estimate'=>'Заявка с главного баннера или шапки','region_estimate'=>'Заявка на выезд в регион','estimate'=>'Быстрый расчёт стоимости','banner'=>'Подбор техники','machine'=>'Аренда техники'];
if(!isset($types[$kind])||($d['consent']??'')!=='on') reply(422,['ok'=>false]);
$name=field($d,'name',60); $phone=field($d,'phone',18); $email=in_array($kind,['hero_estimate','region_estimate'],true) ? '' : field($d,'email',254);
if(!preg_match('/^\p{L}+$/u',$name)||!preg_match('/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/D',$phone)||($email!==''&&(!filter_var($email,FILTER_VALIDATE_EMAIL)||preg_match('/[\r\n]/',$email)))) reply(422,['ok'=>false]);
$rows=['Тип заявки'=>$types[$kind],'Имя'=>$name,'Телефон'=>$phone]; if($email!=='') $rows['Электронная почта']=$email;
if(in_array($kind,['hero_estimate','region_estimate'],true)){if(!in_array($d['expanded']??null,['0','1'],true)) reply(422,['ok'=>false]); $rows['Форма']=$d['expanded']==='1'?'Расширенная':'Краткая';}
if($kind==='estimate'||(in_array($kind,['hero_estimate','region_estimate'],true)&&$d['expanded']==='1')){foreach(['capacity'=>['Грузоподъёмность',30],'boom'=>['Длина стрелы',30],'location'=>['Место работ',250],'workDate'=>['Дата работ',10]] as $k=>[$label,$max]) $rows[$label]=field($d,$k,$max); $date=$rows['Дата работ']; if(!preg_match('/^(\d{4})-(\d{2})-(\d{2})$/D',$date,$m)||!checkdate((int)$m[2],(int)$m[3],(int)$m[1])) reply(422,['ok'=>false]);}
if(in_array($kind,['contact','banner'],true)) $rows['Комментарий']=field($d,'comment',2000);
if($kind==='machine') $rows['Техника']=field($d,'machine',200);
// Private writable directory, outside document root. Limit by IP and recipient.
foreach(['ip:'.($_SERVER['REMOTE_ADDR']??''),$email!==''?'email:'.strtolower($email):'phone:'.$phone] as $key){$path=rtrim($c['rate_dir'],'/').'/'.hash('sha256',$key);$f=fopen($path,'c+');if(!$f||!flock($f,LOCK_EX)) reply(503,['ok'=>false]);$old=json_decode(stream_get_contents($f),true);$times=array_values(array_filter(is_array($old)?$old:[],fn($t)=>is_int($t)&&$t>time()-3600));if(count($times)>=5){fclose($f);reply(429,['ok'=>false]);}$times[]=time();ftruncate($f,0);rewind($f);fwrite($f,json_encode($times));flock($f,LOCK_UN);fclose($f);}
$id=strtoupper(bin2hex(random_bytes(5)));$rows['Номер заявки']=$id;$rows['Дата поступления']=(new DateTimeImmutable('now',new DateTimeZone('Europe/Moscow')))->format('d.m.Y H:i').' МСК';$rows['Согласие на обработку данных']='Получено';
function esc(string $s):string{return htmlspecialchars($s,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');}
function template(string $title,string $intro,array $rows):string{$table='';foreach($rows as $k=>$v)$table.='<tr><td style="padding:12px;border-bottom:1px solid #e0e5e8;color:#52616b">'.esc($k).'</td><td style="padding:12px;border-bottom:1px solid #e0e5e8;overflow-wrap:anywhere">'.nl2br(esc($v)).'</td></tr>';return '<html lang="ru"><body style="margin:0;background:#f3f6f8;font-family:Arial,sans-serif;color:#1a1818"><div style="max-width:640px;margin:24px auto;background:white"><div style="background:#101f29;color:white;padding:28px;font-size:22px;font-weight:bold">ООО «Независимость»</div><div style="padding:28px;border-top:5px solid #8d2434"><h1 style="font-size:24px;color:#8d2434">'.esc($title).'</h1><p style="line-height:1.6">'.esc($intro).'</p><table style="width:100%;border-collapse:collapse;font-size:14px">'.$table.'</table><p style="margin-top:28px">С уважением,<br>ООО «Независимость»<br><a href="tel:+79997993883">+7 999 799 38 83</a><br><a href="mailto:gusev@nzst.ru">gusev@nzst.ru</a></p></div><div style="padding:18px;background:#101f29;color:white;font-size:12px">Аренда и лизинг строительных машин и оборудования</div></div></body></html>';}
function sendHtml(string $to,string $subject,string $body,string $from,string $reply):bool{return mail($to,'=?UTF-8?B?'.base64_encode($subject).'?=', $body,['MIME-Version'=>'1.0','Content-Type'=>'text/html; charset=UTF-8','From'=>'=?UTF-8?B?'.base64_encode('ООО Независимость').'?= <'.$from.'>','Reply-To'=>$reply]);}
$from=$c['from'];if(!filter_var($from,FILTER_VALIDATE_EMAIL))reply(503,['ok'=>false]);
if(!sendHtml('Vodogrei15@mail.ru','Новая заявка № '.$id,template('Новая заявка № '.$id,'На сайте поступило новое обращение. Данные клиента приведены ниже.',$rows),$from,$email!==''?$email:$from))reply(502,['ok'=>false]);
$confirmed=$email!=='' && sendHtml($email,'Ваша заявка № '.$id.' принята',template('Спасибо за обращение!', $name.', благодарим вас за интерес к услугам ООО «Независимость». Ваша заявка принята. Наш специалист свяжется с вами для уточнения деталей. Это подтверждение получения заявки, а не бронирование техники.',$rows),$from,'gusev@nzst.ru');
reply(200,['ok'=>true,'confirmation'=>$confirmed,'id'=>$id]);
