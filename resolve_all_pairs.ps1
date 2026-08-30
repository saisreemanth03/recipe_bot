$dest = "public\images\recipes"

$finalFixes = @{
    "beerakaya-pappu.jpg"   = "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=1000&auto=format&fit=crop&q=80"
    "semiya-upma.jpg"       = "https://images.unsplash.com/photo-1505253758473-96b3015f27eb?w=1000&auto=format&fit=crop&q=80"
    "poha.jpg"              = "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1000&auto=format&fit=crop&q=80"
    "vankaya-pachadi.jpg"   = "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=1000&auto=format&fit=crop&q=80"
    "tomato-pachadi.jpg"    = "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=1000&auto=format&fit=crop&q=80"
    "rava-idli.jpg"         = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=80"
    "vada-pav.jpg"          = "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1000&auto=format&fit=crop&q=80"
    "kathi-roll.jpg"        = "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=1000&auto=format&fit=crop&q=80"
    "chilli-idli.jpg"       = "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000&auto=format&fit=crop&q=80"
    "dondakaya-pachadi.jpg" = "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000&auto=format&fit=crop&q=80"
    "sorakaya-pulusu.jpg"   = "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&auto=format&fit=crop&q=80"
    "bendakaya-pachadi.jpg" = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&auto=format&fit=crop&q=80"
    "oats-upma.jpg"         = "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=1000&auto=format&fit=crop&q=80"
    "gongura-pachadi.jpg"   = "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $finalFixes.Keys) {
    $target = Join-Path $dest $k
    try {
        Invoke-WebRequest -Uri $finalFixes[$k] -OutFile $target -UserAgent "Mozilla/5.0"
        Write-Host "Replaced ${k}"
    } catch {
        Write-Host "Failed ${k}"
    }
}
