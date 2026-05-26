$heroPath = "c:\Users\user\Desktop\Gym\images\hero_fitness.png"
$aboutPath = "c:\Users\user\Desktop\Gym\images\about_shape.png"

if (Test-Path $heroPath) {
    $heroBytes = [IO.File]::ReadAllBytes($heroPath)
    $heroBase64 = [Convert]::ToBase64String($heroBytes)
} else {
    $heroBase64 = ""
}

if (Test-Path $aboutPath) {
    $aboutBytes = [IO.File]::ReadAllBytes($aboutPath)
    $aboutBase64 = [Convert]::ToBase64String($aboutBytes)
} else {
    $aboutBase64 = ""
}

$jsContent = "const heroFitnessImg = `"data:image/png;base64,$heroBase64`";`nconst aboutShapeImg = `"data:image/png;base64,$aboutBase64`";`n"
Set-Content -Path "c:\Users\user\Desktop\Gym\assets.js" -Value $jsContent
Write-Host "Success: assets.js has been created with Base64 image strings."
