$htmlFiles = Get-ChildItem -Filter *.html

foreach ($file in $htmlFiles) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8

    # Fix favicon
    $content = $content -replace '(?s)<link rel="icon".*?</head>', '<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
</head>'

    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
    Write-Host "Fixed $($file.Name)"
}
