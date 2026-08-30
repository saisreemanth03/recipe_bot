$dest = "public\images\recipes"

$downloads = @{
    "hakka-noodles.jpg" = "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=1000&auto=format&fit=crop&q=80"
    "chole-bhature.jpg" = "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=1000&auto=format&fit=crop&q=80"
    "idli-sambar.jpg"   = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $downloads.Keys) {
    $f = Join-Path $dest $k
    Invoke-WebRequest -Uri $downloads[$k] -OutFile $f -UserAgent "Mozilla/5.0"
    Write-Host "Updated $k"
}

Get-ChildItem $dest | Where-Object { $_.Name -in $downloads.Keys } | Select-Object Name, Length
