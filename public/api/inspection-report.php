<?php
declare(strict_types=1);

header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Method not allowed. Use POST.",
    ]);
    exit;
}

$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput ?: "", true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON payload.",
    ]);
    exit;
}

$client = $data["client"] ?? [];
$technician = $data["technician"] ?? [];
$companyInfo = $data["companyInfo"] ?? [];
$sectionA = $data["sectionA"] ?? [];
$ownerRep = $data["ownerRep"] ?? [];
$deficiencyReport = $data["deficiencyReport"] ?? [];
$photos = $data["photos"] ?? [];

$businessName = trim((string)($client["businessName"] ?? ""));
$clientEmail = filter_var(trim((string)($client["email"] ?? "")), FILTER_VALIDATE_EMAIL);
$techName = trim((string)($technician["name"] ?? ""));

if ($businessName === "" || !$clientEmail || $techName === "") {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Business Name, valid Client Email, and Tech Name are required.",
    ]);
    exit;
}

$referenceId = "BHD-REP-" . date("Ymd") . "-" . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
$backupEmail = "service@bostonhoodandduct.com";
$fromEmail = "service@bostonhoodandduct.com";

$esc = static function ($val): string {
    return htmlspecialchars((string)$val, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");
};

// Build HTML Report Body
$html = '<!DOCTYPE html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#0B1F3A;line-height:1.5;max-width:820px;margin:0 auto;padding:20px;">';
$html .= '<div style="border:2px solid #0B1F3A;padding:18px;border-radius:10px;">';
$html .= '<p style="margin:0;color:#E11D2E;font-size:11px;font-weight:bold;text-transform:uppercase;">Boston Hood Cleaning &amp; Inspection Report (' . $esc($referenceId) . ')</p>';
$html .= '<h2 style="margin:6px 0 12px 0;font-size:18px;">Cleaning and Inspection of Commercial Hood and Ventilation System &amp; Deficiency Report</h2>';

$html .= '<table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:12px;margin-bottom:16px;">';
$html .= '<tr>';
$html .= '<td width="34%" valign="top" style="border:1px solid #cbd5e1;background:#f8fafc;">';
$html .= '<strong>Client Business:</strong><br>' . $esc($businessName) . '<br>';
$html .= $esc($client["address"] ?? "") . '<br>' . $esc($client["cityState"] ?? "") . '<br>';
$html .= 'Phone: ' . $esc($client["phone"] ?? "") . '<br>Email: ' . $esc($clientEmail);
$html .= '</td>';
$html .= '<td width="33%" valign="top" align="center" style="border:1px solid #cbd5e1;background:#eff6ff;">';
$html .= '<strong>' . $esc($companyInfo["name"] ?? "BOSTON HOOD & DUCT") . '</strong><br>';
$html .= $esc($companyInfo["address"] ?? "16 Stearns Rd") . '<br>';
$html .= $esc($companyInfo["cityStateZip"] ?? "Wellesley, MA 02482") . '<br>';
$html .= '<strong style="color:#E11D2E;">24 Hr Emergency: ' . $esc($companyInfo["emergencyPhone"] ?? "(857) 800-0890") . '</strong>';
$html .= '</td>';
$html .= '<td width="33%" valign="top" style="border:1px solid #cbd5e1;background:#f8fafc;">';
$html .= '<strong>Tech Name:</strong> ' . $esc($techName) . '<br>';
$html .= '<strong>Date:</strong> ' . $esc($technician["date"] ?? "") . '<br>';
$html .= '<strong>BFD Reg #:</strong> ' . $esc($technician["bfdRegNumber"] ?? "") . '<br>';
$html .= '<strong>Exp Date:</strong> ' . $esc($technician["bfdExpDate"] ?? "");
$html .= '</td>';
$html .= '</tr></table>';

// Section A Responses
$responses = is_array($sectionA["responses"] ?? null) ? $sectionA["responses"] : [];
$comments = is_array($sectionA["comments"] ?? null) ? $sectionA["comments"] : [];
$greaseLoad = is_array($sectionA["greaseLoad"] ?? null) ? $sectionA["greaseLoad"] : [];
$lastService = is_array($sectionA["lastService"] ?? null) ? $sectionA["lastService"] : [];
$cookingTypes = is_array($sectionA["cookingTypes"] ?? null) ? $sectionA["cookingTypes"] : [];

$html .= '<h3 style="margin:14px 0 8px 0;font-size:14px;border-bottom:2px solid #0B1F3A;padding-bottom:4px;">Page 1 — Section A Summary</h3>';
$html .= '<table width="100%" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:12px;">';
$html .= '<tr style="background:#0B1F3A;color:#ffffff;"><th align="left">Item</th><th align="left">Response</th><th align="left">Comments</th></tr>';

foreach ($responses as $itemId => $val) {
    $commentText = $comments[$itemId] ?? "";
    $bg = ($val === "No") ? "#fef2f2" : "#ffffff";
    $html .= '<tr style="background:' . $bg . ';"><td style="border:1px solid #e2e8f0;">Item ' . $esc($itemId) . '</td><td style="border:1px solid #e2e8f0;font-weight:bold;">' . $esc($val) . '</td><td style="border:1px solid #e2e8f0;">' . $esc($commentText) . '</td></tr>';
}

$html .= '<tr><td style="border:1px solid #e2e8f0;">Item 3 (Grease &lt; 2000 microns)</td><td style="border:1px solid #e2e8f0;">H: ' . $esc($greaseLoad["horizontal"] ?? "-") . ' | V: ' . $esc($greaseLoad["vertical"] ?? "-") . ' | Hood: ' . $esc($greaseLoad["hood"] ?? "-") . '</td><td style="border:1px solid #e2e8f0;">' . $esc($comments["3"] ?? "") . '</td></tr>';
$html .= '<tr><td style="border:1px solid #e2e8f0;">Item 4 (Fan &lt; 3175 microns)</td><td style="border:1px solid #e2e8f0;">' . $esc($greaseLoad["fan"] ?? "-") . '</td><td style="border:1px solid #e2e8f0;">' . $esc($comments["4"] ?? "") . '</td></tr>';
$lastSvcText = !empty($lastService["notAvailable"]) ? "Not Available" : (($lastService["date"] ?? "") . " — " . ($lastService["companyName"] ?? ""));
$html .= '<tr><td style="border:1px solid #e2e8f0;">Item 5 (Last Service)</td><td colspan="2" style="border:1px solid #e2e8f0;">' . $esc($lastSvcText) . '</td></tr>';
$cookingStr = implode(", ", array_map("strval", $cookingTypes));
if (!empty($sectionA["cookingOtherText"])) {
    $cookingStr .= " (" . (string)$sectionA["cookingOtherText"] . ")";
}
$html .= '<tr><td style="border:1px solid #e2e8f0;">Item 22 (Cooking System)</td><td colspan="2" style="border:1px solid #e2e8f0;">' . $esc($cookingStr) . '</td></tr>';
$html .= '</table>';

$html .= '<p style="font-size:12px;margin-top:10px;"><strong>Owner Rep:</strong> ' . $esc($ownerRep["name"] ?? "") . ' | <strong>Date:</strong> ' . $esc($ownerRep["date"] ?? "") . '</p>';

// Page 2 Deficiencies
$html .= '<h3 style="margin:18px 0 8px 0;font-size:14px;border-bottom:2px solid #0B1F3A;padding-bottom:4px;">Page 2 — Deficiency Report</h3>';
if (!empty($deficiencyReport["additionalComments"])) {
    $html .= '<p style="font-size:12px;"><strong>Additional Comments:</strong> ' . nl2br($esc($deficiencyReport["additionalComments"])) . '</p>';
}
$defItems = is_array($deficiencyReport["items"] ?? null) ? $deficiencyReport["items"] : [];
if (count($defItems) > 0) {
    $html .= '<table width="100%" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:12px;">';
    $html .= '<tr style="background:#0B1F3A;color:#ffffff;"><th align="left" width="25%">Section / Item #</th><th align="left">Description of Deficiencies</th></tr>';
    foreach ($defItems as $row) {
        $html .= '<tr><td style="border:1px solid #e2e8f0;">' . $esc($row["sectionItem"] ?? "") . '</td><td style="border:1px solid #e2e8f0;">' . $esc($row["description"] ?? "") . '</td></tr>';
    }
    $html .= '</table>';
} else {
    $html .= '<p style="font-size:12px;color:#475569;">No deficiencies reported.</p>';
}

// Page 3 Photos Notice
$validPhotos = is_array($photos) ? array_values(array_filter($photos, static function ($p) {
    return is_array($p) && !empty($p["dataUrl"]);
})) : [];
$html .= '<h3 style="margin:18px 0 8px 0;font-size:14px;border-bottom:2px solid #0B1F3A;padding-bottom:4px;">Page 3 — Before &amp; After Pictures (' . count($validPhotos) . ' attached)</h3>';
$html .= '<p style="font-size:12px;color:#475569;">Attached below are the Before &amp; After service photos and digital signatures.</p>';
$html .= '</div></body></html>';

// Build MIME multipart/mixed email with attachments
$boundary = "BHD_BOUNDARY_" . md5((string)microtime(true));
$headers = [
    "MIME-Version: 1.0",
    "From: BOSTON HOOD & DUCT <" . $fromEmail . ">",
    "Reply-To: " . $backupEmail,
    "Content-Type: multipart/mixed; boundary=\"" . $boundary . "\"",
];

$body = "--" . $boundary . "\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: base64\r\n\r\n";
$body .= chunk_split(base64_encode($html)) . "\r\n";

$attachBase64Image = static function (string $dataUrl, string $fileName) use ($boundary, &$body): void {
    if (preg_match('/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/', $dataUrl, $matches)) {
        $mime = $matches[1];
        $encoded = $matches[2];
        $body .= "--" . $boundary . "\r\n";
        $body .= "Content-Type: " . $mime . "; name=\"" . $fileName . "\"\r\n";
        $body .= "Content-Transfer-Encoding: base64\r\n";
        $body .= "Content-Disposition: attachment; filename=\"" . $fileName . "\"\r\n\r\n";
        $body .= chunk_split($encoded) . "\r\n";
    }
};

foreach ($validPhotos as $index => $photo) {
    $label = preg_replace('/[^a-zA-Z0-9_-]+/', '-', strtolower(($photo["type"] ?? "photo") . "-" . ($photo["area"] ?? "area")));
    $attachBase64Image((string)$photo["dataUrl"], sprintf("%02d-%s.jpg", $index + 1, trim((string)$label, "-")));
}

if (!empty($technician["signature"])) {
    $attachBase64Image((string)$technician["signature"], "tech-signature.png");
}
if (!empty($ownerRep["signature"])) {
    $attachBase64Image((string)$ownerRep["signature"], "owner-rep-signature.png");
}

$body .= "--" . $boundary . "--\r\n";

$subject = "Boston Hood Cleaning & Inspection Report - " . $businessName . " (" . $referenceId . ")";
$headerStr = implode("\r\n", $headers);

$sentClient = mail($clientEmail, $subject, $body, $headerStr);
$sentBackup = mail($backupEmail, "[BACKUP] " . $subject, $body, $headerStr);

if (!$sentClient && !$sentBackup) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Mail server failed to send the report. Please use Print / Save PDF.",
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "referenceId" => $referenceId,
    "clientSent" => $sentClient,
    "backupSent" => $sentBackup,
]);
