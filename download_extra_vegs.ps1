$dest = "public\images\recipes"

$vegImages = @{
    "carrot-curry.jpg"    = "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=1000&auto=format&fit=crop&q=80"
    "cabbage-fry.jpg"     = "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000&auto=format&fit=crop&q=80"
    "gobi-curry.jpg"      = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "mushroom-curry.jpg"  = "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&auto=format&fit=crop&q=80"
    "beetroot-fry.jpg"    = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "drumstick-curry.jpg" = "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=1000&auto=format&fit=crop&q=80"
    "aratikaya-fry.jpg"   = "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $vegImages.Keys) {
    $target = Join-Path $dest $k
    try {
        Invoke-WebRequest -Uri $vegImages[$k] -OutFile $target -UserAgent "Mozilla/5.0"
        Write-Host "Downloaded ${k}"
    } catch {
        Write-Host "Failed ${k}"
    }
}
