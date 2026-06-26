$faviconTag = "    <link rel=`"icon`" href=`"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238B5CF6' stroke-width='2'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/></svg>`" type=`"image/svg+xml`">`n"
$htmlFiles = Get-ChildItem -Filter *.html

foreach ($file in $htmlFiles) {
    $content = Get-Content $file.FullName -Raw
    if ($content -notmatch 'rel="icon"' -and $content -match '</head>') {
        $content = $content.Replace('</head>', $faviconTag + '</head>')
        Set-Content -Path $file.FullName -Value $content -Encoding UTF8
        Write-Host "Added favicon to $($file.Name)"
    }
}
