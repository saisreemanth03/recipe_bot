$dest = "public\images\recipes"

# First copy the generated Bendakaya Fry
Copy-Item "C:\Users\saisr\.gemini\antigravity-ide\brain\cf1240f7-5f7a-4c99-96a5-093cd1782ad7\bendakaya_fry_*.jpg" "$dest\bendakaya-fry.jpg" -Force

$vegList = @{
    "bendakaya-pachadi.jpg" = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "vankaya-vepudu.jpg"    = "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1000&auto=format&fit=crop&q=80"
    "vankaya-pachadi.jpg"   = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "kakarakaya-pulusu.jpg" = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000&auto=format&fit=crop&q=80"
    "dosakaya-pappu.jpg"    = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "dosakaya-pachadi.jpg"  = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "dondakaya-fry.jpg"     = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1000&auto=format&fit=crop&q=80"
    "dondakaya-pachadi.jpg" = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "beerakaya-pappu.jpg"   = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "beerakaya-pachadi.jpg" = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "sorakaya-pulusu.jpg"   = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000&auto=format&fit=crop&q=80"
    "alugadda-fry.jpg"      = "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=1000&auto=format&fit=crop&q=80"
    "tomato-pachadi.jpg"    = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
    "gongura-pachadi.jpg"   = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1000&auto=format&fit=crop&q=80"
}

foreach ($k in $vegList.Keys) {
    $target = Join-Path $dest $k
    if (-not (Test-Path $target)) {
        try {
            Invoke-WebRequest -Uri $vegList[$k] -OutFile $target -UserAgent "Mozilla/5.0"
            Write-Host "Downloaded ${k}"
        } catch {
            Write-Host "Failed ${k}"
        }
    }
}
