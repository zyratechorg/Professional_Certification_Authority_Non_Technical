$htmlFiles = Get-ChildItem -Filter *.html

foreach ($file in $htmlFiles) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8

    # Navbar/Footer Logo regex
    $content = $content -replace '(?s)(<a[^>]*class="logo"[^>]*>).*?</a>', '$1
                <img src="assets/images/logo.svg" alt="PCA Logo" height="32">
            </a>'

    # Auth Logo regex
    $content = $content -replace '(?s)(<div[^>]*class="auth-logo"[^>]*>).*?</div>', '$1
                    <img src="assets/images/logo.svg" alt="PCA Logo" height="40" style="margin: 0 auto;">
                </div>'

    # Favicon regex
    $content = $content -replace '(?s)<link[^>]*rel="icon"[^>]*>', '<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">'

    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
    Write-Host "Updated $($file.Name)"
}
